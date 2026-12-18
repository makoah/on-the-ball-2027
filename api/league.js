import { get, put, head } from "@vercel/blob";
import { randomBytes } from "node:crypto";
import * as E from "../engine.js";
import { submit, round } from "../multiplayer.js";
const secret = () => randomBytes(24).toString("hex");
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  if (
    req.method !== "POST" ||
    !req.headers["content-type"]?.startsWith("application/json")
  )
    return res.status(405).end();
  const { op, room, token, id, role, pos, turn, moves, invite } = req.body;
  const creating = op === "create",
    key = creating ? secret() : room;
  if (typeof key !== "string" || !/^[a-f0-9]{48}$/.test(key))
    return res.status(400).end();
  const path = "leagues/" + key + ".json";
  try {
    let data,
      etag,
      idx = 0,
      write = false;
    if (creating || op === "join") {
      if (
        !Number.isInteger(id) ||
        id < 0 ||
        id >= 30 ||
        !Number.isInteger(role) ||
        role < 0 ||
        role > 6 ||
        !["K", "V", "M", "A"].includes(pos)
      )
        return res.status(400).end();
    }
    if (creating) {
      data = {
        keys: [secret()],
        invite: secret(),
        players: [E.begin(id, role, pos)],
        ready: [false, false],
        turn: 0,
      };
      write = true;
    } else {
      if (op === "join" || op === "ready") etag = (await head(path)).etag;
      const file = await get(path, { access: "private", useCache: false });
      if (!file) return res.status(404).end();

      data = await new Response(file.stream).json();
      idx = data.keys.indexOf(token);
      if (op === "join" && data.invite && invite === data.invite) {
        let a = data.players[0];
        if (id === a.id || Math.floor(id / 10) !== E.club(a).league)
          return res.status(400).end();
        let b = E.begin(id, role, pos);
        b.clubs = structuredClone(a.clubs);
        if (role === 4) E.club(b).focus = pos;
        E.prepare(b);
        data.players.push(b);
        data.keys.push(secret());
        idx = 1;
        data.invite = null;
        write = true;
      }
      if (idx < 0) return res.status(403).end();
      if (
        op === "ready" &&
        data.turn === turn &&
        !data.ready[idx] &&
        data.players.length === 2
      ) {
        try {
          submit(data.players[idx], moves);
        } catch {
          return res.status(422).end();
        }
        data.ready[idx] = true;
        write = true;
        if (data.ready.every(Boolean)) {
          data.replays = round(data.players);
          data.turn++;
          data.ready = [false, false];
        }
      }
    }
    if (write)
      await put(path, JSON.stringify(data), {
        access: "private",
        contentType: "application/json",
        addRandomSuffix: false,
        ...(etag ? { ifMatch: etag, allowOverwrite: true } : {}),
      });
    let other = data.players[1 - idx]?.id;
    let payload = {
      room: key,
      token: data.keys[idx],
      turn: data.turn,
      ready: data.ready[idx],
      other,
      invite: data.invite,
    };
    if (turn !== data.turn || op !== "poll") {
      payload.game = data.players[idx];
      payload.replay = data.replays?.[idx];
    }
    res.json(payload);
  } catch (e) {
    console.error(
      e.name,
      e.message.replace(/[a-f0-9]{32,}/g, "...").slice(0, 200),
    );
    res.status(409).end();
  }
}

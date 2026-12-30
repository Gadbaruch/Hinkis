#!/usr/bin/env python3
"""Make music for TEN (https://gadbaruch.com/ten) and get it back as a link.

    python3 make_set.py            prints a link that opens the example below
    python3 make_set.py song.json  also writes the set as a file, to import with cmd+I

No packages and no network needed. Change SONG and run it again. More sounds, with
the same shape as the ones in SOUNDS: https://gadbaruch.com/ten/about/sounds/index.json
"""
import base64, json, sys, zlib

SOUNDS = {s["name"]: s for s in json.loads(r"""
[{"name":"K808","cat":"kik","osc":[{"wav":"sin","rat":0.35,"ph":90}],"flt":[{"frq":1200,"q":0.7}],"mod":[{"src":"env","routes":[{"dst":1,"idx":0,"amt":100,"tgt":null,"addr":{"rack":"voice","slot":0,"key":"amp","lbl":"amp"}}],"a":0.001,"d":0.85,"r":0.12},{"src":"env","routes":[{"dst":2,"idx":0,"amt":42,"tgt":null,"addr":{"rack":"voice","slot":0,"key":"pitch","lbl":"pitch"}}],"a":0.001,"d":0.1,"r":0.06}],"vox":{"mode":"mono"},"mix":{"lvl":0.95},"hit":48},
{"name":"S909","cat":"snr","osc":[{"wav":"sin","rat":1.1,"amt":0.4},{"rat":0.83,"amt":0.2,"phm":0},{"wav":"nse","amt":1}],"flt":[{"typ":"hp","frq":190,"q":0.7}],"mod":[{"src":"env","routes":[{"dst":1,"idx":0,"amt":100,"tgt":null,"addr":{"rack":"voice","slot":0,"key":"amp","lbl":"amp"}}],"a":0.0003,"d":0.2,"r":0.07,"crv":35},{"src":"env","routes":[{"dst":2,"idx":0,"amt":55,"tgt":null,"addr":{"rack":"voice","slot":0,"key":"pitch","lbl":"pitch"}}],"a":0.0003,"d":0.03,"r":0.03}],"fx":[{"typ":"sat","p1":0.38,"p2":0.31,"p3":0,"p5":0.5,"p7":0.5,"mix":0.85},{"typ":"verb","p1":0.42,"p2":0,"mix":0.17}],"vox":{"mode":"mono"},"mix":{"lvl":0.74},"hit":48},
{"name":"H909","cat":"hh","osc":[{"wav":"nse"},{"wav":"mtl","rat":14,"amt":0.35},{"rat":2},{"rat":2},{"rat":2},{"rat":2},{"rat":2},{"rat":2},{"rat":2},{"rat":2}],"flt":[{"typ":"hp","frq":9200}],"mod":[{"src":"env","routes":[{"dst":1,"idx":0,"amt":100,"tgt":null,"addr":{"rack":"voice","slot":0,"key":"amp","lbl":"amp"}}],"a":0.001,"d":0.032,"r":0.02}],"mix":{"lvl":0.55},"hit":60},
{"name":"CLP","cat":"perc","osc":[{"wav":"nse"},{"rat":2},{"rat":2},{"rat":2},{"rat":2},{"rat":2},{"rat":2},{"rat":2},{"rat":2},{"rat":2}],"flt":[{"typ":"bp","frq":1150,"q":6}],"mod":[{"src":"env","routes":[{"dst":1,"idx":0,"amt":100,"tgt":null,"addr":{"rack":"voice","slot":0,"key":"amp","lbl":"amp"}}],"a":0.004,"d":0.11,"r":0.12}],"fx":[{"typ":"verb","p1":0.57,"p2":0},{"typ":"sat","p1":0.25,"p2":0,"p3":1,"mix":0.35}],"hit":60},
{"name":"EIGHT","cat":"bass","osc":[{"wav":"sin","rat":0.25,"phm":0}],"flt":[{"typ":"off"}],"mod":[{"src":"env","routes":[{"dst":0,"idx":0,"amt":100,"tgt":null,"addr":{"rack":"voice","slot":0,"key":"amp","lbl":"amp"}}],"a":0.001,"d":2.49,"r":0.16,"crv":-1},{"src":"env","routes":[{"dst":0,"idx":0,"amt":39,"tgt":null,"addr":{"rack":"voice","slot":0,"key":"pitch","lbl":"pitch"}}],"a":0.001,"d":0.035,"r":0.03,"crv":60},{"src":"vel","routes":[{"dst":0,"idx":0,"amt":5,"tgt":null,"addr":{"rack":"voice","slot":0,"key":"pitch","lbl":"pitch"}}]},{"src":"press","routes":[{"dst":0,"idx":0,"amt":3,"tgt":null,"addr":{"rack":"voice","slot":0,"key":"pitch","lbl":"pitch"}}],"pg":0.04}],"fx":[{"typ":"sat","p1":0.14,"p2":0.64,"p3":3,"p5":0.28,"p7":0.6,"mix":1}],"vox":{"mode":"mono","glide":0.09},"mix":{"lvl":0.18}},
{"name":"SOLINA","cat":"pad","osc":[{"amt":0.35},{"wav":"saw","rat":2,"amt":0.3,"fine":4},{"wav":"saw","rat":2,"amt":0.2,"fine":-7}],"flt":[{"frq":4200,"q":0.6}],"mod":[{"src":"env","routes":[{"dst":0,"idx":0,"amt":100,"tgt":null,"addr":{"rack":"voice","slot":0,"key":"amp","lbl":"amp"}}],"a":0.12,"d":1,"s":0.95,"r":0.7},{"src":"vel","routes":[{"dst":0,"idx":0,"amt":35,"tgt":null,"addr":{"rack":"flt","slot":0,"key":"frq","lbl":"freq"}}]}],"fx":[{"typ":"filt","p1":0.371314,"p2":0.05,"p3":1,"p4":0.5,"mix":1},{"typ":"phase","p1":0.16,"p2":0.75,"p3":1,"mix":0.5},{"typ":"phase","p1":0.9,"p2":0.14,"p3":1,"mix":0.35},{"typ":"pha","p1":0.03,"p2":0.5,"p3":0.6},{"typ":"verb","p1":0.6,"p3":1,"p5":0.06,"mix":0.2,"rv":1}],"mix":{"lvl":0.541}},
{"name":"DUSK","cat":"lead","osc":[{"wav":"tri","rat":2,"amt":0.6,"fine":-3,"phm":0},{"wav":"saw","amt":0.18,"fine":4}],"flt":[{"frq":480,"q":0.9}],"mod":[{"src":"env","routes":[{"dst":0,"idx":0,"amt":100,"tgt":null,"addr":{"rack":"voice","slot":0,"key":"amp","lbl":"amp"}}],"a":0.02,"d":1,"s":0.9,"r":0.22},{"src":"env","routes":[{"dst":0,"idx":0,"amt":40,"tgt":null,"addr":{"rack":"flt","slot":0,"key":"frq","lbl":"freq"}}],"a":0.1,"d":0.7,"s":0.4,"r":0.15},{"src":"vel","routes":[{"dst":0,"idx":0,"amt":55,"tgt":null,"addr":{"rack":"flt","slot":0,"key":"frq","lbl":"freq"}},{"dst":0,"idx":0,"amt":40,"tgt":null,"addr":{"rack":"osc","slot":1,"key":"amt","lbl":"level"}}]}],"fx":[{"typ":"filt","p1":0.246788,"p2":0.05,"p3":1,"p4":0.5,"mix":1},{"typ":"tape","p1":0.13,"p2":0.2,"mix":1},{"typ":"filt","p1":0.659241,"p2":0.05,"p3":0,"p4":0.5,"mix":1},{"typ":"dly","p1":0.273077,"p2":0.42,"p3":3,"p5":-0.7,"mix":0.2},{"typ":"verb","p1":0.55,"p2":0.55,"p3":1,"p5":0.06,"mix":0.2,"rv":1}],"vox":{"mode":"mono","glide":0.1},"mix":{"lvl":0.223}},
{"name":"KALIMBA","cat":"keys","osc":[{"wav":"sin","amt":0.8,"phm":0},{"rat":6.27,"amt":0.29,"phm":0},{"rat":3.1,"amt":0.09,"phm":0},{"rat":14.3,"amt":0.08,"phm":0},{"wav":"brwn","amt":0.8,"phm":0},{"mode":1,"dst":1,"rat":3,"amt":0.18,"phm":0},{"wav":"dust","amt":0.22,"phm":0},{"wav":"pink","amt":0.25,"phm":0}],"flt":[{"typ":"off"}],"mod":[{"src":"env","routes":[{"dst":0,"idx":0,"amt":100,"tgt":null,"addr":{"rack":"voice","slot":0,"key":"amp","lbl":"amp"}}],"a":0.001,"d":1.5,"r":0.5,"crv":17},{"src":"env","routes":[{"dst":0,"idx":0,"amt":100,"tgt":null,"addr":{"rack":"osc","slot":1,"key":"amt","lbl":"level"}}],"a":0.001,"d":0.38,"r":0.3},{"src":"env","routes":[{"dst":0,"idx":0,"amt":100,"tgt":null,"addr":{"rack":"osc","slot":2,"key":"amt","lbl":"level"}},{"dst":0,"idx":0,"amt":100,"tgt":null,"addr":{"rack":"osc","slot":6,"key":"amt","lbl":"level"}}],"a":0.001,"d":0.4,"r":0.3},{"src":"env","routes":[{"dst":0,"idx":0,"amt":100,"tgt":null,"addr":{"rack":"osc","slot":3,"key":"amt","lbl":"level"}},{"dst":0,"idx":0,"amt":100,"tgt":null,"addr":{"rack":"osc","slot":5,"key":"amt","lbl":"level"}}],"a":0.001,"d":0.07,"r":0.07},{"src":"env","routes":[{"dst":0,"idx":0,"amt":100,"tgt":null,"addr":{"rack":"osc","slot":4,"key":"amt","lbl":"level"}},{"dst":0,"idx":0,"amt":100,"tgt":null,"addr":{"rack":"osc","slot":7,"key":"amt","lbl":"level"}}],"a":0.001,"d":0.03,"r":0.03},{"src":"lfo","routes":[{"dst":0,"idx":0,"amt":0.14,"tgt":null,"addr":{"rack":"fx","slot":2,"key":"p1","lbl":"time"}}],"rate":0.37},{"src":"vel","routes":[{"dst":0,"idx":0,"amt":36,"tgt":null,"addr":{"rack":"osc","slot":1,"key":"amt","lbl":"level"}},{"dst":0,"idx":0,"amt":40,"tgt":null,"addr":{"rack":"osc","slot":5,"key":"amt","lbl":"level"}}]},{"src":"key","routes":[{"dst":0,"idx":0,"amt":-31,"tgt":null,"addr":{"rack":"mod","slot":0,"key":"d","lbl":"dec"}}]}],"fx":[{"typ":"filt","p1":0.398063,"p2":0.2,"p3":4,"p4":0.625,"mix":1},{"typ":"sat","p1":0.04,"p2":0.85,"p3":7,"p5":0.12,"p7":0.63,"mix":1},{"typ":"dly","p1":0.00846154,"p2":0,"p3":2,"p5":0.62,"mix":0.32},{"typ":"verb","p2":0.35,"p3":1,"p5":0.06,"mix":0.17,"rv":1}],"mix":{"lvl":0.415}},
{"name":"RAINDROP","cat":"plk","osc":[{"wav":"sin","rat":2,"amt":0.45,"phm":0},{"rat":2,"amt":0.1,"fine":3,"phm":0}],"flt":[{"typ":"off"}],"mod":[{"src":"env","routes":[{"dst":0,"idx":0,"amt":100,"tgt":null,"addr":{"rack":"voice","slot":0,"key":"amp","lbl":"amp"}}],"a":0.001,"d":0.35,"r":0.25,"crv":-20},{"src":"env","routes":[{"dst":0,"idx":0,"amt":-42,"tgt":null,"addr":{"rack":"voice","slot":0,"key":"pitch","lbl":"pitch"}}],"a":0.001,"d":0.035,"r":0.03},{"src":"vel","routes":[{"dst":0,"idx":0,"amt":75,"tgt":null,"addr":{"rack":"osc","slot":1,"key":"amt","lbl":"level"}}]}],"fx":[{"typ":"filt","p1":0.270971,"p2":0.05,"p3":1,"p4":0.5,"mix":1},{"typ":"verb","p1":0.6,"p2":0.4,"p3":1,"p5":0.2,"mix":0.26,"rv":1}],"mix":{"lvl":0.291}}]
""")}

# Time is in beats from the start of the loop. Notes are MIDI numbers, 60 is middle C.
# A note is (time, midi, length in beats, velocity 0 to 1). A chord is several notes at one time.
# A drum is tuned to one note, its "hit": SOUNDS["K808"]["hit"].
BAR = 4
CHORDS = [(57, 60, 64), (53, 57, 60), (48, 55, 64), (55, 59, 62)]          # Am F C G
ROOTS = [45, 41, 48, 43]

SONG = {
    "bpm": 112,
    "key": 9,        # 0 is C, 1 is C#, up to 11 for B. 9 is A
    "scale": "min",  # maj min dor mix pmaj pmin hmin chr
    "swing": 20,     # 0 to 100
    "channels": {    # 1 to 9. "bars" is how long that channel loops: they need not agree
        1: {"sound": "K808", "bars": 1, "notes": [(t, 48, .2, .95) for t in (0, 1, 2, 3)]},
        2: {"sound": "S909", "bars": 1, "notes": [(1, 48, .2, .85), (3, 48, .2, .9)]},
        3: {"sound": "H909", "bars": 1, "notes": [(i / 2, 60, .1, .8 if i % 2 else .45) for i in range(8)]},
        5: {"sound": "EIGHT", "bars": 4, "notes": [(b * BAR + t, ROOTS[b], .4, .85) for b in range(4) for t in (0, .75, 1.5, 2.5, 3.25)]},
        6: {"sound": "SOLINA", "bars": 4, "notes": [(b * BAR, n, 3.5, .6) for b in range(4) for n in CHORDS[b]]},
        8: {"sound": "DUSK", "bars": 4, "notes": [(0, 76, 1, .7), (1.5, 74, .5, .6), (2, 72, 1.5, .7), (4, 69, 2, .7), (8, 67, 1, .6), (9.5, 69, .5, .6), (10, 72, 2, .7), (12, 74, 1.5, .7), (14, 71, 1.5, .6)]},
    },
}

SCALES = ["maj", "min", "dor", "mix", "pmaj", "pmin", "hmin", "chr"]


def lane(bars=1, notes=()):
    for t, midi, dur, vel in notes:
        assert 0 <= t < bars * BAR, f"a note at beat {t} is outside a loop of {bars} bars"
        assert 0 <= midi <= 127 and dur > 0 and 0 < vel <= 1, f"check this note: {(t, midi, dur, vel)}"
    return {"unit": "B", "count": bars, "state": "on", "auto": not notes, "grid": 0.25, "mute": False, "solo": False,
            "events": [{"t": t, "midi": m, "dur": d, "vel": v} for t, m, d, v in notes]}


def make(song):
    presets, lanes = [{"name": "Master", "cat": "misc"}], [lane(4)]          # place 0 is the master
    for ch in range(1, 10):
        c = song["channels"].get(ch)
        sound = json.loads(json.dumps(SOUNDS[c["sound"]] if c else {"name": "Empty", "cat": "keys"}))
        if c and "level" in c: sound.setdefault("mix", {})["lvl"] = c["level"]    # 0 to 1. Each sound brings its own
        if c and "pan" in c: sound.setdefault("mix", {})["pan"] = c["pan"]        # -1 left, 1 right
        if c and "name" in c: sound["name"] = c["name"]
        presets.append(sound)
        lanes.append(lane(c["bars"], c["notes"]) if c else lane())
    empty = {"state": "on", "sw": 0, "lanes": [lane() for _ in range(10)]}
    return {"v": 28, "bpm": song["bpm"], "grv": {"typ": 0, "amt": song.get("swing", 0)}, "arr": lane(4),
            "presets": presets, "patterns": [{"state": "on", "sw": 0, "lanes": lanes}] + [empty] * 9}


def link(song):
    body = {"cfg": {"scaleOn": 1, "key": song["key"], "scale": SCALES.index(song["scale"])}, "set": make(song)}
    z = zlib.compressobj(9, zlib.DEFLATED, -15)                              # raw deflate, no header
    raw = z.compress(json.dumps(body, separators=(",", ":")).encode()) + z.flush()
    return "https://gadbaruch.com/ten/#set=1." + base64.urlsafe_b64encode(raw).decode().rstrip("=")


if __name__ == "__main__":
    if len(sys.argv) > 1:
        with open(sys.argv[1], "w") as f: json.dump(make(SONG), f)
    print(link(SONG))

#!/usr/bin/env python3
"""上位記事を本当に全文読んだかを、サブエージェントの操作記録から測る（rules.md 3-3）。

使い方:
  python3 prompts/blog/tools/reading_coverage.py <操作記録.jsonl> <保存した本文.txt> [...]
  python3 prompts/blog/tools/reading_coverage.py -v <操作記録.jsonl> <保存した本文.txt>   # 表示されなかった行を出す

操作記録: ~/.claude/projects/<プロジェクト>/<会話ID>/subagents/agent-<担当ID>.jsonl
出力: 本文ファイルごとに、担当の画面（ツールの結果）に表示された割合（%）。
判定: 90%以上なら全文。届かないものは -v で見て、欠けがメニュー・関連記事だけかを確かめる。
"""
import sys, json, html, unicodedata as U

def norm(s):
    return ''.join(c for c in U.normalize('NFKC', html.unescape(s)) if U.category(c)[0] in 'LN')

def texts(o):
    if isinstance(o, str):
        yield o
    elif isinstance(o, list):
        for x in o:
            yield from texts(x)
    elif isinstance(o, dict):
        if o.get('type') == 'text':
            yield o.get('text', '')
        elif o.get('type') == 'tool_result':
            yield from texts(o.get('content'))

def shown(path):
    out = []
    for line in open(path, errors='ignore'):
        try:
            d = json.loads(line)
        except ValueError:
            continue
        c = (d.get('message') or {}).get('content')
        if isinstance(c, list):
            for x in c:
                if isinstance(x, dict) and x.get('type') == 'tool_result':
                    out += list(texts(x.get('content')))
    return norm(' '.join(out))

def main():
    args = sys.argv[1:]
    verbose = '-v' in args
    args = [a for a in args if a != '-v']
    if len(args) < 2:
        sys.exit(__doc__)
    seen = shown(args[0])
    worst = 100
    for f in args[1:]:
        tot = hit = 0
        missing = []
        for line in open(f, errors='ignore').read().split('\n'):
            k = norm(line)
            # 1行を150字ごとに区切り、各区切りの先頭40字が画面に出たかを見る
            parts = [k[j:j + 40] for j in range(0, len(k), 150)]
            parts = [p for p in parts if len(p) >= 12]
            ok = [p in seen for p in parts]
            tot += len(parts); hit += sum(ok)
            if parts and not all(ok):
                missing.append(line.strip()[:80])
        pct = 100 * hit // tot if tot else 0
        worst = min(worst, pct)
        print(f'{pct:3d}%  {f}')
        if verbose:
            for m in missing:
                print('      未表示:', m)
    sys.exit(0 if worst >= 90 else 1)

if __name__ == '__main__':
    main()

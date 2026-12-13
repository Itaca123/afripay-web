#!/usr/bin/env python3
"""Fails if the published Flutter web bundle regresses the closed MVP.

Scans app/main.dart.js (compiled output). Deploy stays on main via GitHub Pages.
This script does not publish anything.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

FORBIDDEN_TABLES = {
    "wallets",
    "transactions",
    "agents",
    "exchange_rates",
    "wallet_ledger",
    "payout_queue",
    "agent_wallets",
}
# eP is select. ZG is a column filter used before select, not a write.
READ_METHODS = {"eP", "ZG"}
CONFIG_AUDIT = re.compile(
    r'\.es\("(app_security_settings|security_events|[^"]*audit[^"]*|[^"]*config[^"]*)"\)\.(\w+)'
)


def unescape(js: str) -> str:
    js = re.sub(r"\\u([0-9a-fA-F]{4})", lambda m: chr(int(m.group(1), 16)), js)
    js = re.sub(r"\\x([0-9a-fA-F]{2})", lambda m: chr(int(m.group(1), 16)), js)
    return js


def fail(errors: list[str], message: str) -> None:
    errors.append(message)


def main() -> int:
    root = Path(sys.argv[1] if len(sys.argv) > 1 else "app")
    bundle = root / "main.dart.js"
    if not bundle.is_file():
        print(f"missing {bundle}", file=sys.stderr)
        return 1
    plain = unescape(bundle.read_text(encoding="utf-8", errors="replace"))
    errors: list[str] = []

    for match in re.finditer(r'\.es\("([^"]+)"\)\.(\w+)', plain):
        table, method = match.group(1), match.group(2)
        if table in FORBIDDEN_TABLES and method not in READ_METHODS:
            fail(errors, f"escrita directa em {table} via .{method}")
        if CONFIG_AUDIT.match(match.group(0)) and method not in READ_METHODS:
            fail(errors, f"escrita directa em {table} via .{method}")

    for match in re.finditer(
        r'\.es\("mobile_money_deposits"\)\.mF\((.{0,500})', plain
    ):
        payload = match.group(1)
        if any(token in payload for token in ("status", "reference_id", "completed", "SUCCESS")):
            fail(errors, "insert de mobile money traz estado, referência ou completed")

    if "kyc-id-verification" in plain:
        fail(errors, "chamada activa à função kyc-id-verification (Didit)")
    if "process_emis_deposit" in plain:
        fail(errors, "chamada a process_emis_deposit com Multicaixa fechado")
    if re.search(r"shouldCreateUser\s*:\s*(!0|true)", plain) or "signUp(" in plain:
        fail(errors, "fluxo de registo aberto")
    if "Registo em breve" not in plain:
        fail(errors, "falta o aviso Registo em breve")
    if "Multicaixa em breve" not in plain:
        fail(errors, "falta Depósito Multicaixa em breve")
    if "Volta em breve" not in plain:
        fail(errors, "falta o aviso de KYC pendente")
    if "Centre de gains" not in plain:
        fail(errors, "falta Centre de gains em francês")

    for match in re.finditer(r"Express / Unitel", plain):
        ahead = plain[match.start() : match.start() + 48]
        if "Angola" in ahead:
            continue
        behind = plain[max(0, match.start() - 400) : match.start()]
        if "if(!" not in behind:
            fail(errors, "Express / Unitel sem guarda de painel que não é RDC")
            break

    lookup = plain.find("lookup_phone_account")
    if lookup < 0:
        fail(errors, "lookup_phone_account não está no bundle")
    else:
        call = plain[lookup : lookup + 160]
        if "p_ip" in call or "p_phone" not in call:
            fail(errors, "lookup_phone_account não usa só p_phone")

    pin = plain.find('"set_wallet_pin"')
    if pin < 0:
        fail(errors, "set_wallet_pin não está no bundle")
    else:
        call = plain[max(0, pin - 220) : pin + 40]
        if "p_user_id" in call or "p_uid" in call:
            fail(errors, "set_wallet_pin recebe id de utilizador")

    if errors:
        print("guard_web_app: FAIL")
        for item in errors:
            print("-", item)
        return 1
    print("guard_web_app: ok")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

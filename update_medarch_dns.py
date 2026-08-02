import urllib.request
import urllib.error
import json
import sys

TOKEN = "REDACTED_API_TOKEN"
ZONE_ID = "9c1ba72e7cf8bbe8695ffb1ac910a553"
IP = "93.188.80.101"
DOMAINS = ["medarch.uzinc.uz", "api.medarch.uzinc.uz"]

def get_records():
    url = f"https://api.cloudflare.com/client/v4/zones/{ZONE_ID}/dns_records"
    req = urllib.request.Request(url, headers={"Authorization": f"Bearer {TOKEN}", "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req) as response:
            return json.loads(response.read().decode())['result']
    except Exception as e:
        print("Error getting records:", e)
        return []

def create_record(name):
    url = f"https://api.cloudflare.com/client/v4/zones/{ZONE_ID}/dns_records"
    data = json.dumps({"type": "A", "name": name, "content": IP, "ttl": 1, "proxied": True}).encode()
    req = urllib.request.Request(url, data=data, headers={"Authorization": f"Bearer {TOKEN}", "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req) as response:
            print(f"Created {name}")
    except urllib.error.HTTPError as e:
        print(f"Error creating {name}:", e.read().decode())

def update_record(record_id, name):
    url = f"https://api.cloudflare.com/client/v4/zones/{ZONE_ID}/dns_records/{record_id}"
    data = json.dumps({"type": "A", "name": name, "content": IP, "ttl": 1, "proxied": True}).encode()
    req = urllib.request.Request(url, data=data, headers={"Authorization": f"Bearer {TOKEN}", "Content-Type": "application/json"}, method='PUT')
    try:
        with urllib.request.urlopen(req) as response:
            print(f"Updated {name}")
    except urllib.error.HTTPError as e:
        print(f"Error updating {name}:", e.read().decode())

records = get_records()
for d in DOMAINS:
    existing = next((r for r in records if r['name'] == d), None)
    if existing:
        if existing['content'] != IP:
            update_record(existing['id'], d)
        else:
            print(f"{d} is already up to date with {IP}")
    else:
        create_record(d)

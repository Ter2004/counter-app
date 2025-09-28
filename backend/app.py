from flask import Flask, jsonify
from flask_cors import CORS
import redis

app = Flask(__name__)
CORS(app)

r = redis.Redis(host="redis", port=6379, decode_responses=True)

@app.route("/get", methods=["GET"])
def get_count():
    count = r.get("counter") or 0
    return jsonify({"value": int(count)})

@app.route("/increase", methods=["POST"])
def increase_count():
    count = r.incr("counter")
    return jsonify({"value": count})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)

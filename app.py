from flask import Flask, request, jsonify, render_template
import requests

app = Flask(__name__)

# ----------------------------
# HOME PAGE
# ----------------------------
@app.route("/")
def home():
    return render_template("index.html")


# ----------------------------
# REAL ROAD ROUTING (OSRM)
# ----------------------------
@app.route("/route")
def route():

    start_lat = request.args.get("start_lat")
    start_lng = request.args.get("start_lng")
    end_lat = request.args.get("end_lat")
    end_lng = request.args.get("end_lng")

    if not all([start_lat, start_lng, end_lat, end_lng]):
        return jsonify({"error": "Missing coordinates"}), 400

    # OSRM API (real roads)
    url = (
        "http://router.project-osrm.org/route/v1/driving/"
        f"{start_lng},{start_lat};{end_lng},{end_lat}"
        "?overview=full&geometries=geojson"
    )

    response = requests.get(url)
    data = response.json()

    route_data = data["routes"][0]

    return jsonify({
        "distance_km": round(route_data["distance"] / 1000, 2),
        "duration_min": round(route_data["duration"] / 60, 2),
        "path": route_data["geometry"]["coordinates"]
    })


# ----------------------------
# RUN SERVER
# ----------------------------
if __name__ == "__main__":
    app.run(debug=True)
from flask import Flask, render_template, request, jsonify
import json, os

app = Flask(__name__)

ARCHIVO_DATOS = "datos.json"


def guardar_datos(data):
    with open(ARCHIVO_DATOS, "w", encoding="utf-8") as archivo:
        json.dump(data, archivo, indent=4, ensure_ascii=False)


@app.route("/")
def inicio():
    return render_template("index.html")


@app.route("/formulario")
def formulario():
    return render_template("formulario.html")


@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")


@app.route("/api/guardar", methods=["POST"])
def api_guardar():
    data = request.json
    guardar_datos(data)
    return jsonify({"mensaje": "Datos sincronizados con servidor"})


if __name__ == "__main__":
    app.run(debug=True)

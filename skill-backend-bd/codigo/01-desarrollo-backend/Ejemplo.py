import json, threading, urllib.request, urllib.error
from http.server import BaseHTTPRequestHandler, HTTPServer

def pedir(metodo, ruta, datos=None):          # hace de cliente
    cuerpo = json.dumps(datos).encode() if datos else None
    peticion = urllib.request.Request(BASE + ruta, data=cuerpo, method=metodo)
    try:
        with urllib.request.urlopen(peticion) as r:
            print(metodo, ruta, "->", r.status, r.read().decode())
    except urllib.error.HTTPError as e:
        print(metodo, ruta, "->", e.code, e.read().decode())

class Api(BaseHTTPRequestHandler):            # hace de servidor
    def log_message(self, *a): pass
    def responder(self, codigo, datos=None):
        self.send_response(codigo)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        if datos is not None:
            self.wfile.write(json.dumps(datos).encode())

    CITAS = [{"id": 1, "hora": "08:00"}]

    def do_GET(self):
        if self.path == "/citas":
            self.responder(200, self.CITAS)
        else:
            self.responder(404, {"error": "no existe"})

    def do_POST(self):
        largo = int(self.headers["Content-Length"])
        datos = json.loads(self.rfile.read(largo))
        if "hora" not in datos:
            self.responder(400, {"error": "falta la hora"})
        elif any(c["hora"] == datos["hora"] for c in self.CITAS):
            self.responder(409, {"error": "hora ocupada"})
        else:
            cita = {"id": len(self.CITAS) + 1, "hora": datos["hora"]}
            self.CITAS.append(cita)
            self.responder(201, cita)

servidor = HTTPServer(("127.0.0.1", 0), Api)   # puerto libre
BASE = "http://127.0.0.1:%d" % servidor.server_port
threading.Thread(target=servidor.serve_forever, daemon=True).start()

pedir("GET", "/citas")
pedir("POST", "/citas", {"hora": "09:00"})
pedir("POST", "/citas", {"hora": "08:00"})
pedir("POST", "/citas", {"medico": "R1"})
pedir("GET", "/facturas")
servidor.shutdown()

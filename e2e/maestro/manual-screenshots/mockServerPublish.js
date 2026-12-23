/* global http */
// see e2e/scripts/mock-arena-server.py
http.post("http://localhost:9095/mock/publish", { body: "{}" });

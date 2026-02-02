function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    switch (data.action) {
      case "guardar":
        return guardarRegistro(data);

      case "config_add":
        return agregarConfig(data);

      case "config_delete":
        return eliminarConfig(data);

      case "config_list":
        return respuesta(JSON.stringify(obtenerConfigs()));


      default:
        return respuesta("acción no válida");
    }

  } catch (err) {
    return respuesta("error");
  }
}

function respuesta(texto) {
  return ContentService
    .createTextOutput(texto)
    .setMimeType(ContentService.MimeType.TEXT);
}

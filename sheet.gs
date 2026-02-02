function guardarRegistro(data) {
  const sheet = SpreadsheetApp
    .openById(data.sheetId)
    .getSheetByName(data.sheetName);

  sheet.appendRow([
    data.nombre,
    data.asiste,
    data.restri,
    new Date()
  ]);

  return respuesta("ok");
}

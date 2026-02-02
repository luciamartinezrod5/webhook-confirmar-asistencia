function enviarResumenDiario() {
  const configs = obtenerConfigs();
  const hoy = new Date();
  hoy.setHours(0,0,0,0);

  const fechaTexto = Utilities.formatDate(
    hoy,
    Session.getScriptTimeZone(),
    "dd/MM/yyyy"
  );

  configs.forEach(config => {
    const sheet = SpreadsheetApp
      .openById(config.sheetId)
      .getSheetByName(config.sheetName);

    if (!sheet) return;

    const rows = sheet.getDataRange().getValues();
    if (rows.length <= 1) return;

    const data = rows.slice(1);

    const registrosHoy = data.filter(r => {
      const fecha = new Date(r[r.length - 1]);
      fecha.setHours(0,0,0,0);
      return fecha.getTime() === hoy.getTime();
    });

    if (registrosHoy.length === 0) return;

    let cuerpo =
      "Hola! A continuación te mostramos el resumen de los registros del día " +
      fechaTexto +
      ".\n\n";

    registrosHoy.forEach(r => {
      cuerpo +=
        "👤 Nombre Completo: " + r[0] + "\n" +
        "📌 ¿Asiste?: " + r[1] + "\n" +
        "🍕 Restricción alimentaria: " + r[2] + "\n" +
        "---------------------------------------------------------------\n";
    });

    cuerpo += "\n";
    cuerpo += "Podés ver todos los registros acá:\n" + config.sheetUrl + "\n\n";
    cuerpo += "Muchas gracias por elegirnos! 💖\n";
    cuerpo += "jl tarjetas web.";

    MailApp.sendEmail({
      to: config.email,
      subject: "✏️ Resumen diario de asistencias - " + fechaTexto,
      body: cuerpo
    });
  });
}
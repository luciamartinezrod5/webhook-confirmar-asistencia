function obtenerConfigs() {
  const props = PropertiesService.getScriptProperties();
  const raw = props.getProperty("configsMail");
  return raw ? JSON.parse(raw) : [];
}

function guardarConfigs(configs) {
  PropertiesService
    .getScriptProperties()
    .setProperty("configsMail", JSON.stringify(configs));
}

function agregarConfig(data) {
  const configs = obtenerConfigs();

  configs.push({
    sheetId: data.sheetId,
    sheetName: data.sheetName,
    sheetUrl: data.sheetUrl,
    email: data.email
  });

  guardarConfigs(configs);
  return respuesta("config agregada");
}

function eliminarConfig(data) {
  const configs = obtenerConfigs();

  const nuevas = configs.filter(c =>
    !(c.sheetId === data.sheetId && c.email === data.email)
  );

  guardarConfigs(nuevas);
  return respuesta("config eliminada");
}
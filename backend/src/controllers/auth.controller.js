const authService = require("../services/auth.service");
const {esTextoValido} = require("../utils/validators");

async function register(req, res) {
  try {
    const { name, email, password } = req.body || {};

  if(!esTextoValido(name)){
    return res.status(400).json({
      success: false,
      mensaje: "name debe ser texto y no estar vacío"
    });
  }
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!regex.test(email)) {
    return res.status(400).json({
      success: false,
      mensaje:"El correo electrónico no es válido"
    });
  }

  if(typeof password !== 'string' || password.length < 8){
    return res.status(400).json({
        success: false,
        mensaje: "password debe tener al menos 8 caracteres"
    });
  }

  const usuario = await authService.crearUsuario({ name, email, password });

  res.status(201).json({
    success: true,
    usuario: usuario
  });
  } catch (error) {
    if(error.code === '23505'){
        return res.status(409).json({
            success: false,
            mensaje: "Este correo ya está registrado"
        });
    }
    console.error("Error al registrar el usuario", error);
    res.status(500).json({
        success: false,
        mensaje: "No se pudo registrar el usuario"
    });
  }
}

module.exports = {
    register
};
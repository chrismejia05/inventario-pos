import prisma from '../config/db.js';
import { AppError } from '../utils/appError.js';
import bycrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const usuarioPublico = {
  id: true,
  nombre: true,
  email: true,
  rol: true,
  activo: true,
  creadoEn: true,
};

async function UsuarioExiste(email) {

    const usuarioExiste = await prisma.usuario.findUnique({
        where: { email },
    })

    if (usuarioExiste) throw new AppError('Ya existe un usuario vinculado a ese correo electrónico', 409);
}

export async function obtenerUsuarios() {
    return await prisma.usuario.findMany({
        select: usuarioPublico,
        orderBy: { id: 'asc' }
    })
}

export async function crearUsuario({ nombre, email, password, rol, activo }) {
    await UsuarioExiste(email);

    const hash = await bycrypt.hash(password, 12);

    const usuario = await prisma.usuario.create({
        data: {
            nombre,
            email,
            password: hash,
            rol,
            activo
        },
        select: usuarioPublico
    });

    const token = jwt.sign(
    { id: usuario.id, rol: usuario.rol }, // payload
    process.env.JWT_SECRET, // secret key
    { expiresIn: '8h' } // options
    );

    return usuario;

}

export async function loginUsuario({ email, password }) {

  const usuario = await prisma.usuario.findUnique({
    where: { email },
  });

  if (!usuario) throw new AppError('Credenciales inválidas', 401); // error faltan credenciales validas

  const comparar = await bycrypt.compare(password, usuario.password);

  if (!comparar) throw new AppError('Credenciales inválidas', 401);

  if (!usuario.activo) throw new AppError('El usuario está inactivo', 403); // error niega dar acceso si el usuario está inactivo
  

  const token = jwt.sign(
    { id: usuario.id, rol: usuario.rol },
    process.env.JWT_SECRET,
    { expiresIn: '8h', algorithm: 'HS256' }
  );

  const { password: _, ...usuarioFinal } = usuario; // destructuring usando operador rest para eliminar la propiedad password del objeto usuario antes de devolverlo en la respuesta

  return {
    usuario: usuarioFinal,
    token,
  };
}

export async function obtenerUsuarioId(id) {

  const usuarioId = Number(id);

  if (Number.isNaN(usuarioId)) throw new AppError('El ID del usuario debe ser un número válido', 400);

  const usuario = await prisma.usuario.findUnique({
    where: { id: usuarioId },
    select: usuarioPublico
  });

  if (!usuario) throw new AppError('Usuario no encontrado', 404);

  return usuario;
}

export async function actualizarUsuario(id, { nombre, email, password, rol, activo }) {
  const usuario = await obtenerUsuarioId(id);

  if (email && email !== usuario.email) await UsuarioExiste(email);

  const datosActualizar = {
    nombre,
    email,
    rol,
    activo,
  };

  if (password) {
    datosActualizar.password = await bycrypt.hash(password, 12);
  }

  return await prisma.usuario.update({
    where: { id: usuario.id },
    data: datosActualizar,
    select: usuarioPublico,
  });
}

export async function eliminarUsuario(id) {

  const usuario = await obtenerUsuarioId(id);

  return await prisma.usuario.delete({
    where: { id: usuario.id },
    select: usuarioPublico
  });

}

export async function cerrarSesion(token, exp) {
  const expiraEn = new Date(exp * 1000);

  await prisma.tokenRevocado.create({
    data: {
      token,
      expiraEn,
    },
  });

  await prisma.tokenRevocado.deleteMany({
    where: {
      expiraEn: { lt: new Date() },
    },
  });
}

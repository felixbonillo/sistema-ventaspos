import React from "react";
import { useState } from "react";
import Input from "@/components/atoms/Input/Input";
import Button from "@/components/atoms/Button/Button";
import Label from "@/components/atoms/Label/Label";

//--- Componente: LoginScreen (Pantalla de Inicio de Sesión) ---
//Este componente se encarga de mostrar el formulario del login y manejar su logica
//Recibe una prop 'onLoginSuccess' que es una función a ejecutar al iniciar sesión correctamente

function LoginScreen({ onLoginSuccess }) {
  // 1° Declararion de estados locales con useState
  // Username y password guardaran lo que los usuarios escriba en el formulario

  const [username, setUsername] = useState(""); //Estado para el nombre de usuario (vacio inicialmente)
  const [password, setPassword] = useState(""); //Estado para la contraseña (vacio inicialmente)
  const [error, setError] = useState(""); //Estado para manejar errores (vacio inicialmente)

  // 2° Funcion handleLogin: Se ejecuta cuando el usuario envia el formulario
  const handleLogin = (e) => {
    e.preventDefault(); // Previene el comportamiento por defecto del formulario al recargar el navegador
    setError(""); // Limpia cualquier mensaje de error previo antes de intentar el login

    // 3° Logica de autenticacion simulada:
    // En un sistema real, llamariamos a una api de backend para verificar credenciales.
    // Comprobamos si el usuario y la contraseña coinciden con los valores predefinidos.

    if (username === "admin" && password === "admin") {
      onLoginSuccess("admin"); //Si es 'admin', llamamos a la función onLoginSuccess con el rol 'admin'
    } else if (username === "seller" && password === "seller") {
      onLoginSuccess("seller"); //Si es 'seller', llamamos a la función onLoginSuccess con el rol 'seller'
    } else {
      setError(
        "Credenciales incorrectas, intenta con admin/admin o seller/seller"
      ); //Si las credenciales no coinciden
    }
  };

  // 4° JSX: del componente LoginScreen (tailwindcss)

  return (
    /* Contenedor principal: ocupa toda la altura de la pantalla y centra su contenido */
    /* Tarjeta del formulario: Fondo blanco, sombra, padding, borde redondeado, ancho*/
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Iniciar Sesion
        </h2>
        {/* Formulario de inicio de sesión */}
        {/* Utilizamos un formulario controlado: los valores de los inputs son gestionados por el estado de React */}
        {/* Al enviar el formulario, llamamos a la funcion handleLogin */}
        {/* Utilizamos clases de Tailwind CSS para estilizar los inputs y el botón */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <Label htmlFor="username" text={"Usuario"}> Usuario </Label>
            <Input
              type="text"
              id="username"
              placeholder="admin o seller"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            {/* Valor del input controlado por el estado 'username' */}
            {/* Actualiza el estado 'username' cada vez que el usuario escribe */}
            {/* Campo obligatorio */}
          </div>
          <div>
            <Label htmlFor="password" text={"Contraseña"}> </Label>
            <Input
              type="password"
              id="password"
              placeholder="admin o seller"
              value={password} //
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {/*Valor del input controlado por el estado 'password' */}
            {/* Actualiza el estado 'password' cada vez que el usuario escribe */}
            {/* Campo obligatorio */}
          </div>
          {/*Renderizado condicional*/}
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <Button type="submit" variant="primary" className="w-full">
            Acceder
          </Button>
        </form>
      </div>
    </div>
  );
}

export default LoginScreen;

Historias de Usuario para OrangeHRM

001. Autenticación Básica

## Como 
usuario del sistema

## quiero 
poder ingresar mis credenciales (usuario y contraseña) en la página de login

## para 
acceder a mi panel personalizado de OrangeHRM con mi información de recursos humanos

--

**Criterios de aceptación:**

- El formulario de login solicita usuario y contraseña.
- Al enviar credenciales válidas, el usuario es redirigido a su dashboard.
- Al enviar credenciales inválidas, se muestra un mensaje de error adecuado.


----

002. Recordar Sesión

## Como 
usuario frecuente

## quiero 
que el sistema me ofrezca una opción de “Recordar sesión”

## para 
evitar tener que ingresar mis credenciales cada vez que entro al sistema

--

**Criterios de aceptación:**

- Se presenta un checkbox “Recordar sesión” en el login.
- Si está habilitado, el sistema mantiene la sesión activa por un periodo extendido sin pedir login repetido (configurable admin).


----

003. Recuperación de Contraseña

## Como 
usuario que olvidé mi contraseña

## quiero 
tener un enlace para recuperar o restablecer mi contraseña

## para 
poder volver a acceder a mi cuenta de OrangeHRM

--

**Criterios de aceptación:**

- Existe un enlace “¿Olvidaste tu contraseña?” en la pantalla de login.
- Al hacer clic, se inicia un flujo seguro de recuperación vía email u otro método.


----

004. Seguridad de Login (2FA)

## Como 
administrador de seguridad

## quiero 
que el sistema requiera una autenticación de dos factores (2FA) al iniciar sesión

## para 
proteger mejor las cuentas de usuario contra accesos no autorizados

--

**Criterios de aceptación:**

- Después de introducir credenciales correctas, se solicita un segundo factor (OTP, app autenticadora).
- El inicio de sesión se completa solo si el 2FA es exitoso.


----

005. Manejo de Sesión Expirada

## Como
 usuario autenticado

## quiero
 que el sistema me informe cuando mi sesión haya expirado

## para
 que pueda iniciar sesión nuevamente sin perder mi lugar

 --

**Criterios de aceptación:**

- La sesión expira luego de un período de inactividad razonable.
- Aparece un mensaje que indica “Sesión expirada” y redirige al login.


----

006. Acceso con Diferentes Roles

## Como
 administrador

## quiero
 que tanto empleados como administradores puedan iniciar sesión por la misma pantalla, pero con distintos accesos según su rol

## para
 asegurar que cada usuario vea solo lo que le corresponde.

 --

**Criterios de aceptación:**

- Usuarios estándar ven menú limitado (mi información, solicitudes, etc.).
- Administradores ven funciones de gestión (usuarios, reportes, etc.).


----

007. Interfaz Amigable y Accesible

## Como
 usuario

## quiero
 que la página de inicio de sesión sea intuitiva y accesible

## para
 que sea fácil ingresar y entender los mensajes del sistema sin errores

 --

**Criterios de aceptación:**

- El formulario es claro y responsivo.
- Mensajes de error ayudan a corregir problemas (no genéricos).


----
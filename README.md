# TecnoShop 🛒

Tienda online hecha con React para el examen de **Programación de Componentes** (IPLACEX).

Tiene una lista de productos con carrito de compras, un formulario de contacto que guarda los datos en Firebase, inicio de sesión con Firebase Auth y subida de imágenes a Firebase Storage. También se puede exportar como APK para Android usando Cordova.

- **Demo en Netlify:** https://ex-componentes-tecnoshop.netlify.app
- **Repositorio:** https://github.com/Naru9909/ex_componentes

## Tecnologías

- React 18 + Vite
- React Router (HashRouter)
- Bootstrap 5
- simple-react-validator
- Firebase (Firestore, Auth y Storage)
- Cordova + Android Studio (para el APK)

## Estructura del proyecto

```
tienda-react/
├── public/img/            imágenes de los productos
├── src/
│   ├── components/
│   │   ├── ListaProductos.jsx   componente PADRE (de clase), maneja el carrito
│   │   ├── Producto.jsx         componente HIJO, muestra el producto y el botón
│   │   ├── Carrito.jsx          muestra los productos agregados y el total
│   │   └── Navbar.jsx
│   ├── pages/
│   │   ├── DetalleProducto.jsx  ruta con parámetro /producto/:id
│   │   ├── Formulario.jsx       formulario con validaciones + Firestore
│   │   ├── Login.jsx            login y registro con Firebase Auth
│   │   └── Perfil.jsx           subida de imágenes a Firebase Storage
│   ├── data/productos.js
│   ├── firebase.js              configuración de Firebase
│   ├── App.jsx                  rutas
│   └── main.jsx
├── cordova/                     archivos para generar el APK
├── scripts/copiar-cordova.js
└── netlify.toml
```

## Cómo ejecutarlo

1. Clonar el repo e instalar dependencias:

   ```bash
   npm install
   ```

2. Copiar `.env.example` como `.env` y completar con los datos de Firebase (están en *Configuración del proyecto → Tus apps → App web*).

3. Levantar el proyecto:

   ```bash
   npm run dev
   ```

4. (Opcional, para subir imágenes) en otra terminal levantar el emulador de Storage:

   ```bash
   npm run emulador
   ```

## Lo que se hizo en cada ejercicio

### Ejercicio 1 – Componentes y carrito

- `ListaProductos` es el componente **padre** y es de clase. Guarda el carrito en su `state` y lo actualiza con `this.setState({})`.
- Con `productos.map()` se crea un componente `Producto` (**hijo**) por cada producto.
- **Padre → hijo:** el padre le pasa el producto por props.
- **Hijo → padre:** el padre le pasa la función `agregarProducto` como callback (`onAgregar`) y el hijo la llama al apretar el botón.
- Se usan los métodos del ciclo de vida `componentDidMount` (cargar el carrito guardado) y `componentDidUpdate` (guardar el carrito en localStorage cuando cambia).

### Ejercicio 2 – Formulario + Firebase

- Formulario de contacto en `Formulario.jsx` (componente de clase).
- Las validaciones se hacen con **simple-react-validator** con mensajes en español: nombre obligatorio y solo letras, correo válido, teléfono de 9 números, asunto obligatorio y mensaje entre 10 y 500 caracteres.
- Si todo está bien se guarda en **Firestore** en la colección `contactos`.

### Ejercicio 3 – Bootstrap, Auth, Storage y APK

- Todos los componentes usan clases de **Bootstrap** (navbar, cards, grid, formularios, alertas).
- **Firebase Auth:** registro e inicio de sesión con correo y contraseña. La página `/perfil` está protegida, si no hay sesión te manda al login.
- **Firebase Storage:** en el perfil se pueden subir imágenes, cada usuario tiene su carpeta `usuarios/<uid>`.

### Nota sobre Storage (emulador)

Desde 2024 Firebase pide el plan **Blaze** (con tarjeta de crédito) para activar Storage en proyectos nuevos. Como es un proyecto de estudio, usamos el **emulador local de Firebase** (Firebase Local Emulator Suite), que funciona igual que el servicio real pero corre en el computador.

Cuando la app se abre en `localhost`, `src/firebase.js` conecta Storage al emulador automáticamente. Auth y Firestore siguen usando el proyecto real de Firebase.

Para usarlo hay que tener Java (JDK 17 o superior; sirve el que trae Android Studio) y levantarlo en otra terminal:

```bash
npm run emulador
```

- Emulador de Storage: `127.0.0.1:9199`
- Panel para ver los archivos subidos: http://127.0.0.1:4000/storage

En la versión publicada en Netlify la subida de imágenes no funciona porque el emulador solo corre en local.

## Configuración de Firebase

En la consola de Firebase:

1. Crear el proyecto y registrar una app web.
2. **Authentication** → habilitar *Correo electrónico/contraseña*.
3. **Firestore Database** → crear la base de datos.
4. **Storage** → se usa el emulador (ver la nota de arriba).

Las reglas están en `firestore.rules` y `storage.rules`. Las de Firestore se suben con:

```bash
npx firebase-tools deploy --only firestore:rules
```

Reglas usadas:

```
// Firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /contactos/{id} {
      allow create: if true;
      allow read: if request.auth != null;
    }
  }
}
```

```
// Storage
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /usuarios/{uid}/{archivo} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

## Despliegue en Netlify

1. Subir el proyecto a GitHub.
2. En Netlify: *Add new site → Import an existing project* y elegir el repo.
3. El `netlify.toml` ya tiene el comando (`npm run build`) y la carpeta (`dist`).
4. En *Site configuration → Environment variables* agregar las mismas variables del `.env`.
5. En Firebase → Authentication → Settings → *Dominios autorizados*, agregar el dominio de Netlify.

Se usa `HashRouter` para que las rutas funcionen en Netlify y en Cordova sin configurar redirecciones.

## Generar el APK (Cordova)

Requisitos: Android Studio (con SDK y build-tools), JDK 17, Gradle y Cordova (`npm install -g cordova`). Hay que tener las variables `ANDROID_HOME` y `JAVA_HOME` configuradas.

```bash
# 1. compilar React y copiar el build a cordova/www
npm run build:cordova

# 2. dentro de la carpeta cordova
cd cordova
npm install
cordova platform add android
cordova requirements        # revisa que esté todo instalado
cordova build android       # APK de prueba
```

El APK queda en `cordova/platforms/android/app/build/outputs/apk/debug/`.

### Firmar el APK

```bash
# crear la llave (solo la primera vez)
keytool -genkey -v -keystore tecnoshop.keystore -alias tecnoshop -keyalg RSA -keysize 2048 -validity 10000

# build release firmado
cordova build android --release -- --keystore=tecnoshop.keystore --alias=tecnoshop --storePassword=<clave> --password=<clave> --packageType=apk
```

El APK firmado queda en `platforms/android/app/build/outputs/apk/release/`. Para probarlo se copia al celular (o con `adb install app-release.apk`) y se instala habilitando "orígenes desconocidos".

> El archivo `.keystore` no se sube a GitHub (está en el `.gitignore`).

## Integrantes

- _(nombre)_
- _(nombre)_

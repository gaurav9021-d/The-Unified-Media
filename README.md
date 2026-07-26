# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

## 🎨 Get Shit Done Kit (GSDK) Integration

The **Get Shit Done Kit** (originally by Creative Tim) has been successfully cloned and copied from GitHub into this project. The assets are located under the [public/gsdk](file:///c:/Users/GAURAV/OneDrive/Desktop/project_creation/03_unified-media/web-site/new_website/public/gsdk) directory.

### How to use GSDK in this project:

#### 1. Import GSDK Styles Globally or in Specific Components
To make the GSDK styles available globally, you can add the following imports at the top of your [src/main.jsx](file:///c:/Users/GAURAV/OneDrive/Desktop/project_creation/03_unified-media/web-site/new_website/src/main.jsx):

```javascript
import "/gsdk/css/bootstrap.css";
import "/gsdk/css/gsdk.css";
import "/gsdk/css/font-awesome.css";
```

> [!WARNING]
> Because GSDK is built on Bootstrap 3, importing these styles globally may override/conflict with Tailwind CSS styles. If you notice styling issues, consider styling specific pages with Bootstrap classes separately or wrapping them in a scoped container.

#### 2. Load jQuery and GSDK Javascript Components (Optional)
If you need interactive components (like switches, custom checkboxes, or sliders) to initialize automatically, you can add the scripts to your [index.html](file:///c:/Users/GAURAV/OneDrive/Desktop/project_creation/03_unified-media/web-site/new_website/index.html) before the closing `</body>` tag:

```html
<script src="/gsdk/js/jquery.js"></script>
<script src="/gsdk/js/jquery-ui.js"></script>
<script src="/gsdk/js/bootstrap.js"></script>
<script src="/gsdk/js/gsdk-checkbox.js"></script>
<script src="/gsdk/js/gsdk-radio.js"></script>
<script src="/gsdk/js/gsdk-bootstrapswitch.js"></script>
<script src="/gsdk/js/get-shit-done.js"></script>
```


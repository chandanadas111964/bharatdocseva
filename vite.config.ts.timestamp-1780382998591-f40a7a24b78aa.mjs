// vite.config.ts
import { defineConfig } from "file:///sessions/hopeful-dazzling-hypatia/mnt/Claude%20Cowork/pdf-compress-web/node_modules/vite/dist/node/index.js";
import react from "file:///sessions/hopeful-dazzling-hypatia/mnt/Claude%20Cowork/pdf-compress-web/node_modules/@vitejs/plugin-react/dist/index.js";
var vite_config_default = defineConfig({
  plugins: [react()],
  optimizeDeps: {
    // Pre-bundle these so Vite doesn't try to re-transform them on the fly
    include: ["pdf-lib"],
    exclude: ["pdfjs-dist"]
  },
  build: {
    target: "esnext",
    rollupOptions: {
      output: {
        manualChunks: {
          pdflib: ["pdf-lib"],
          react: ["react", "react-dom"],
          motion: ["framer-motion"]
        }
      }
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvc2Vzc2lvbnMvaG9wZWZ1bC1kYXp6bGluZy1oeXBhdGlhL21udC9DbGF1ZGUgQ293b3JrL3BkZi1jb21wcmVzcy13ZWJcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIi9zZXNzaW9ucy9ob3BlZnVsLWRhenpsaW5nLWh5cGF0aWEvbW50L0NsYXVkZSBDb3dvcmsvcGRmLWNvbXByZXNzLXdlYi92aXRlLmNvbmZpZy50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vc2Vzc2lvbnMvaG9wZWZ1bC1kYXp6bGluZy1oeXBhdGlhL21udC9DbGF1ZGUlMjBDb3dvcmsvcGRmLWNvbXByZXNzLXdlYi92aXRlLmNvbmZpZy50c1wiO2ltcG9ydCB7IGRlZmluZUNvbmZpZyB9IGZyb20gJ3ZpdGUnXG5pbXBvcnQgcmVhY3QgZnJvbSAnQHZpdGVqcy9wbHVnaW4tcmVhY3QnXG5cbmV4cG9ydCBkZWZhdWx0IGRlZmluZUNvbmZpZyh7XG4gIHBsdWdpbnM6IFtyZWFjdCgpXSxcbiAgb3B0aW1pemVEZXBzOiB7XG4gICAgLy8gUHJlLWJ1bmRsZSB0aGVzZSBzbyBWaXRlIGRvZXNuJ3QgdHJ5IHRvIHJlLXRyYW5zZm9ybSB0aGVtIG9uIHRoZSBmbHlcbiAgICBpbmNsdWRlOiBbJ3BkZi1saWInXSxcbiAgICBleGNsdWRlOiBbJ3BkZmpzLWRpc3QnXSxcbiAgfSxcbiAgYnVpbGQ6IHtcbiAgICB0YXJnZXQ6ICdlc25leHQnLFxuICAgIHJvbGx1cE9wdGlvbnM6IHtcbiAgICAgIG91dHB1dDoge1xuICAgICAgICBtYW51YWxDaHVua3M6IHtcbiAgICAgICAgICBwZGZsaWI6IFsncGRmLWxpYiddLFxuICAgICAgICAgIHJlYWN0OiAgWydyZWFjdCcsICdyZWFjdC1kb20nXSxcbiAgICAgICAgICBtb3Rpb246IFsnZnJhbWVyLW1vdGlvbiddLFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9LFxuICB9LFxufSlcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBbVksU0FBUyxvQkFBb0I7QUFDaGEsT0FBTyxXQUFXO0FBRWxCLElBQU8sc0JBQVEsYUFBYTtBQUFBLEVBQzFCLFNBQVMsQ0FBQyxNQUFNLENBQUM7QUFBQSxFQUNqQixjQUFjO0FBQUE7QUFBQSxJQUVaLFNBQVMsQ0FBQyxTQUFTO0FBQUEsSUFDbkIsU0FBUyxDQUFDLFlBQVk7QUFBQSxFQUN4QjtBQUFBLEVBQ0EsT0FBTztBQUFBLElBQ0wsUUFBUTtBQUFBLElBQ1IsZUFBZTtBQUFBLE1BQ2IsUUFBUTtBQUFBLFFBQ04sY0FBYztBQUFBLFVBQ1osUUFBUSxDQUFDLFNBQVM7QUFBQSxVQUNsQixPQUFRLENBQUMsU0FBUyxXQUFXO0FBQUEsVUFDN0IsUUFBUSxDQUFDLGVBQWU7QUFBQSxRQUMxQjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUNGLENBQUM7IiwKICAibmFtZXMiOiBbXQp9Cg==

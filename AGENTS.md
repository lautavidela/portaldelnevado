# Portal del Nevado

## Flujo de trabajo de Git

Estas instrucciones se aplican a todas las sesiones de Codex de José Martínez y Lautaro en este repositorio.

1. Antes de comenzar, ejecutá `git status --short --branch` y comprobá la rama actual y el estado del árbol de trabajo.
2. Trabajá exclusivamente en `main`. No crees ramas nuevas. Si la rama activa es otra, informalo antes de continuar y preservá cualquier trabajo local.
3. Si detectás conflictos o cambios de otro desarrollador, informá qué encontraste antes de continuar. No descartes, sobrescribas ni incluyas cambios ajenos en tu commit.
4. Antes de modificar archivos, actualizá `main` con `git pull --ff-only origin main`. Si falla o las ramas divergieron, detené la actualización e informá el problema. No intentes resolverlo con una fusión o un rebase automático.
5. Desarrollá y validá localmente. Revisá el diff y comunicá los resultados y las pruebas pendientes antes de solicitar aprobación.
6. Creá commits descriptivos solo después de que el usuario apruebe los cambios. Incluí únicamente los archivos correspondientes al trabajo aprobado.
7. Ejecutá `git push origin main` únicamente cuando el usuario autorice la publicación. La aprobación de un commit local no autoriza el push. Si el remoto avanzó, informalo antes de continuar.
8. Nunca hagas force push, tampoco con `--force-with-lease`.

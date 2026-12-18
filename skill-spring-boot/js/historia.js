// Historia de Spring Boot (unidad 1). Fechas comprobadas en spring.io; estado a 18 de diciembre de 2026.
window.HISTORIA = `
## 🌱 El origen: antes de Spring
A principios de los años 2000, las aplicaciones empresariales en Java se hacían con **J2EE** y sus componentes **EJB**: eran potentes, pero pesadas, con mucho XML, difíciles de probar y atadas a un servidor de aplicaciones.

En **octubre de 2002**, **Rod Johnson** publicó el libro *Expert One-on-One J2EE Design and Development*. El código que lo acompañaba proponía otra forma: objetos Java sencillos y un contenedor que los crea y los conecta (**inyección de dependencias**). De ahí nació **Spring Framework**, cuya versión 1.0 salió el **24 de marzo de 2004**.

## 🤯 El problema: configurar Spring costaba
Spring creció mucho (web, datos, seguridad…) y arrancar un proyecto exigía elegir versiones compatibles, escribir mucha configuración y desplegar un WAR en un servidor aparte. En **2012** se pidió en el propio proyecto una forma de crear aplicaciones web sin depender de ese contenedor externo. A partir de esa idea se empezó **Spring Boot** en 2013, con **Phil Webb** y **Dave Syer** al frente.

## 🚀 El nacimiento: Spring Boot 1.0 (abril de 2014)
Spring Boot no reemplaza a Spring: lo **configura por ti**.

- **Autoconfiguración:** mira qué librerías tienes y configura lo habitual.
- **Starters:** una dependencia trae un conjunto compatible.
- **Servidor incluido:** Tomcat va dentro; la aplicación se ejecuta con \`java -jar\`.
- **Actuator:** muestra el estado y las métricas de la aplicación.

## 📈 La evolución

| Versión | Fecha | Spring Framework | Java mínimo | Lo más importante |
|---|---|---|---|---|
| 1.0 | abril 2014 | 4 | 6 | Autoconfiguración, starters y servidor embebido |
| 2.0 | marzo 2018 | 5 | 8 | Programación reactiva (WebFlux) y HTTP/2 |
| 3.0 | noviembre 2022 | 6 | 17 | Paso de \`javax\` a \`jakarta\`, imágenes nativas con GraalVM y observabilidad |
| 4.0 | noviembre 2025 | 7 | 17 | Spring Boot dividido en módulos más pequeños |
| 4.1 | junio 2026 | 7 | 17 | Soporte de Spring gRPC y mejoras en la configuración de Jackson |
| 4.2 | noviembre 2026 | 7 | 17 | AMQP 1.0, arranque más rápido del JAR; **RestTemplate** queda obsoleto |

## 🆕 La actualidad (diciembre de 2026)
- La línea más nueva es **Spring Boot 4.2** (19 de noviembre de 2026).
- La línea **4.1** sigue recibiendo correcciones (4.1.4, del 17 de diciembre de 2026).
- El soporte gratuito de **4.0** termina el **31 de diciembre de 2026**.
- Para llamar a otras API, lo recomendado es **RestClient** en lugar de RestTemplate.

## 🎓 Para contarlo en clase
*J2EE era complicado → Spring lo simplificó → configurar Spring se volvió complicado → Spring Boot lo resolvió con valores por defecto.*
`;
window.HISTORIA_FUENTES = [
  ["Spring Framework 1.0", "https://spring.io/blog/2004/03/24/spring-framework-1-0-final-released"],
  ["Spring Boot 1.0", "https://spring.io/blog/2014/04/01/spring-boot-1-0-ga-released/"],
  ["Spring Boot 2.0", "https://spring.io/blog/2018/03/01/spring-boot-2-0-goes-ga/"],
  ["Spring Boot 3.0", "https://spring.io/blog/2022/11/24/spring-boot-3-0-goes-ga/"],
  ["Spring Boot 4.1", "https://spring.io/blog/2026/06/10/spring-boot-4/"],
  ["Spring Boot 4.2", "https://spring.io/blog/2026/11/19/spring-boot-4-2-0-available-now/"],
];

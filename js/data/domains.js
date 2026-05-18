/* Données des domaines — js/data/domains.js */
const DOMAINS = [
  { id:'web',        icon:'🌐', name:{fr:'Web Full-Stack',en:'Web Full-Stack',ru:'Веб Full-Stack',de:'Web Full-Stack'},
    color:'#00D4FF', url:'domains/web.html',
    desc:{fr:'Flask, Node.js, Next.js, Strapi, SQLAlchemy, MVC',en:'Flask, Node.js, Next.js, Strapi, SQLAlchemy, MVC',ru:'Flask, Node.js, Next.js, Strapi, SQLAlchemy, MVC',de:'Flask, Node.js, Next.js, Strapi, SQLAlchemy, MVC'} },
  { id:'streaming',  icon:'📡', name:{fr:'Streaming & WebRTC',en:'Streaming & WebRTC',ru:'Стриминг и WebRTC',de:'Streaming & WebRTC'},
    color:'#FF6B35', url:'domains/streaming.html',
    desc:{fr:'Mediasoup SFU, Socket.IO, MediaRecorder, MSE, Radio TV Web',en:'Mediasoup SFU, Socket.IO, MediaRecorder, MSE, Radio TV Web',ru:'Mediasoup SFU, Socket.IO, MediaRecorder, MSE, Radio TV Web',de:'Mediasoup SFU, Socket.IO, MediaRecorder, MSE, Radio TV Web'} },
  { id:'iot',        icon:'🔌', name:{fr:'IoT & Embarqué',en:'IoT & Embedded',ru:'IoT и Встраиваемые',de:'IoT & Eingebettet'},
    color:'#10B981', url:'domains/iot.html',
    desc:{fr:'ESP32-CAM, FreeRTOS, PlatformIO, Espressif IDF, MQTT, C++',en:'ESP32-CAM, FreeRTOS, PlatformIO, Espressif IDF, MQTT, C++',ru:'ESP32-CAM, FreeRTOS, PlatformIO, Espressif IDF, MQTT, C++',de:'ESP32-CAM, FreeRTOS, PlatformIO, Espressif IDF, MQTT, C++'} },
  { id:'devops',     icon:'🖥️', name:{fr:'DevOps & Admin Linux',en:'DevOps & Linux Admin',ru:'DevOps и Админ Linux',de:'DevOps & Linux Admin'},
    color:'#7B61FF', url:'domains/devops.html',
    desc:{fr:'Nginx, PM2, VPS Contabo, OVH, o2switch, bash, VPN, SCP, rsync',en:'Nginx, PM2, VPS Contabo, OVH, o2switch, bash, VPN, SCP, rsync',ru:'Nginx, PM2, VPS Contabo, OVH, o2switch, bash, VPN, SCP, rsync',de:'Nginx, PM2, VPS Contabo, OVH, o2switch, bash, VPN, SCP, rsync'} },
  { id:'securite',   icon:'🛡️', name:{fr:'Sécurité Système',en:'System Security',ru:'Безопасность Систем',de:'System-Sicherheit'},
    color:'#F59E0B', url:'domains/securite.html',
    desc:{fr:'pfSense, OpenVAS, Lynis, RBAC, bcrypt, IDS, PAM',en:'pfSense, OpenVAS, Lynis, RBAC, bcrypt, IDS, PAM',ru:'pfSense, OpenVAS, Lynis, RBAC, bcrypt, IDS, PAM',de:'pfSense, OpenVAS, Lynis, RBAC, bcrypt, IDS, PAM'} },
  { id:'analyse',    icon:'📊', name:{fr:'Analyse & BI',en:'Analytics & BI',ru:'Анализ и BI',de:'Analyse & BI'},
    color:'#EC4899', url:'domains/analyse.html',
    desc:{fr:'Matomo, XGBoost, Gnuplot, benchmarks, rapports LaTeX',en:'Matomo, XGBoost, Gnuplot, benchmarks, LaTeX reports',ru:'Matomo, XGBoost, Gnuplot, benchmarks, LaTeX reports',de:'Matomo, XGBoost, Gnuplot, benchmarks, LaTeX reports'} },
  { id:'ia',         icon:'🤖', name:{fr:'IA & Vision',en:'AI & Computer Vision',ru:'ИИ и Зрение',de:'KI & Vision'},
    color:'#8B5CF6', url:'domains/ia.html',
    desc:{fr:'MLBPH custom (libmlbph.so), LBPH, ctypes, Web Speech API',en:'Custom MLBPH (libmlbph.so), LBPH, ctypes, Web Speech API',ru:'MLBPH custom (libmlbph.so), LBPH, ctypes, Web Speech API',de:'MLBPH custom (libmlbph.so), LBPH, ctypes, Web Speech API'} },
  { id:'academique', icon:'📚', name:{fr:'Académique',en:'Academic',ru:'Академические',de:'Akademisch'},
    color:'#06B6D4', url:'domains/academique.html',
    desc:{fr:'Radio TV Web N°14, UML/Scrum, rapports LaTeX, Matomo',en:'Radio TV Web N°14, UML/Scrum, LaTeX reports, Matomo',ru:'Radio TV Web N°14, UML/Scrum, LaTeX reports, Matomo',de:'Radio TV Web N°14, UML/Scrum, LaTeX reports, Matomo'} },
];

window.DOMAINS = DOMAINS;

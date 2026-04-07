// ============================================
// GESTOR DE PRODUCTOS - FÁCIL DE EDITAR
// ============================================
// Para agregar fotos: coloca archivos .jpg, .png en la carpeta "imagenes/"
// y referencia como: 'imagenes/tu-imagen.jpg'
// También puedes usar URLs completas como: 'https://...'
// Para videos por producto puedes usar:
// video: 'ruta' (mismo video para ambos botones), o
// presentationVideo: 'ruta', testimonialVideo: 'ruta'

const WHATSAPP_NUMBER = '573224653780'; // Cambiar por tu número
const POPULAR_CATEGORY = 'mas-populares';
const POPULAR_PRODUCTS_LIMIT = 4;
const FIREBASE_PURCHASES_PATH = 'catalogo/purchases';

let sharedPurchases = {};

const productsConfig = {
    alimentos: [
        { img: 'https://file.healthgreenworld.com/file/image/20230629/8c09b16b88604ba985b8b89bcbc0aaa5.jpg', title: 'LACTIBERRY', desc: 'Saludables y deliciosas.', price: '$108.000COP', benefits: 'Ricas en vitaminas, bajas en calorías, energía natural.', presentationVideo: 'https://file.healthgreenworld.com/file/image/vedio/20210815/e8ffb2d89f80451a8400829db3942cd1.mp4' }, 
        { img: 'https://file.healthgreenworld.com/file/image/20230629/2476f8b015c14aafa7c1732123c20695.jpg', title: 'CAFE CON GANODERMA', desc: 'Sabor, bienestar y salud integral.', price: '$96.000COP', benefits: 'Fortalece el sistema inmunológico, gracias a los polisacáridos y triterpenos del ganoderma.  Aporta energía natural y sostenida, sin provocar ansiedad o palpitaciones.  Contribuye a la desintoxicación del organismo, apoyando la función hepática.  Ayuda a mejorar la digestión y el equilibrio intestinal.  Favorece la salud cardiovascular, apoyando la circulación y el control del colesterol.  Apoya la regulación del estrés, promoviendo bienestar físico y mental.  Puede ayudar a mejorar la calidad del sueño cuando se consume de forma constante.  Contribuye al equilibrio del sistema nervioso.', presentationVideo: 'https://file.healthgreenworld.com/file/image/vedio/20220421/8f32606b81934e95b5ab34b730eb820a.mp4'},
        { img: 'https://file.healthgreenworld.com/file/image/20230629/31d53c9456904a878c45d49e0c6f9e05.jpg', title: 'DULCES DE ARANDANOS', desc: 'Desayuno perfecto.', price: '$24.000COP', benefits: 'Alto en fibra, energizante, variedad de sabores.', presentationVideo: 'https://file.healthgreenworld.com/file/image/vedio/20210709/d2b520372c7747bfa6a8bc095f90067b.mp4' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/aca6566230954727b8789f63f0196fe6.jpg', title: 'CAFE CON ARANDANOS', desc: 'ENERGÍA CON ANTIOXIDANTES.', price: '$96.000COP', benefits: 'Poder antioxidante natural.  Energía sostenida.  Apoyo al metabolismo.  Mejor estado de ánimo.  Sabor exquisito y equilibrado.', presentationVideo: 'https://file.healthgreenworld.com/file/image/vedio/20210709/6b59b79bfa734bd49326dbe35363d7f3.mp4' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/a00428836b7c4fd984e5a5f07025e642.jpg', title: 'MERMELADA DE ARANDANOS', desc: 'Una forma deliciosa de apoyar tu bienestar.', price: '$48.000COP', benefits: 'Rica en antioxidantes.  Apoyo al sistema inmunológico. Mejora la salud digestiva.  Cuidado del sistema cardiovascular.  Energía natural.   Apoyo a la salud urinaria gracias a sus propiedades antibacterianas.', presentationVideo: 'https://file.healthgreenworld.com/file/image/vedio/20220421/e9936485237f4dde9878c21fa0da1528.mp4' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/a91a431a65534dd794a2d6479d813255.jpg', title: 'PROTENIA DE ARANDANOS Y SOYA', desc: 'Proteína de calidad.', price: '$150.000COP', benefits: 'Baja en grasa, rica en proteínas, saludable.', presentationVideo: 'https://file.healthgreenworld.com/file/image/vedio/20210709/45e895162b51400fa3ab2437e9c4a2f2.mp4' },
        { img: 'https://file.healthgreenworld.com/file/image/20250826/2350e07d295c422cb60e9dec3e313897.png', title: 'JUGO DE BAYAS', desc: 'INMUNIDAD AL SIGUIENTE NIVEL.', price: '$102.000COP', benefits: 'Tu sistema inmunológico no se improvisa, se fortalece todos los días. Berry Juice HGW es una fórmula concentrada con extractos premium de berries, diseñada para apoyar: Defensas naturales. Alto aporte de Vitamina C. Protección antioxidante celular Salud cardiovascular Función cerebral Fórmula vegana, natural y con delicioso sabor a arándano. No es una moda. Es prevención estratégica. Invierte en tu salud hoy y siente la diferencia.', presentationVideo: 'video link'},
        { img: 'https://file.healthgreenworld.com/file/image/20220711/e2305095e8de445dbe0dc955f9ccfea7.jpg', title: 'CAFE CON TE NEGRO', desc: 'Probióticos.', price: '$84.000COP', benefits: 'Mejora digestión, fortalece inmunidad, delicioso.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20220711/08993faaffd7480cb7731719b6dfc0b9.jpg', title: 'CAFE CON ARANDANOS Y GANODERMA', desc: 'Acompañante perfecto.', price: '$84.000COP', benefits: 'Alto en fibra, bajo índice glucémico, nutritivo.', presentationVideo: 'video link' },
        { img: 'https://file.healthgreenworld.com/file/image/20250826/44f52e5ed84a4ffe9e1bfae8f3253c99.png', title: 'PURE BLUEBERRY', desc: 'Natural • Delicioso • Nutritivo.', price: '$234.000COP', benefits: 'Rico en antioxidantes que ayudan a combatir el envejecimiento. Favorece la salud del corazón. Apoya la memoria y la función cerebral. Ayuda a mantener el sistema urinario saludable. Aporta energía natural y vitalidad.', presentationVideo: 'video link' },
        { img: 'https://file.healthgreenworld.com/file/image/20251007/6df313faa72546d2ad13b38214dc2a0e.png', title: 'GALLETAS CON ARANDANOS', desc: 'Sabor único.', price: '$90.000COP', benefits: 'Rico en calcio, proteína, versátil en recetas.', presentationVideo: 'video link' },
        { img: 'https://file.healthgreenworld.com/file/image/20250830/dfe16d7d04e041c08784f0ca5878d73c.jpg', title: 'CONCENTRADO DE ARANDANOS', desc: 'Descubre el poder natural del arándano en cada botella.', price: '$260.000COP', benefits: 'Rico en antioxidantes que ayudan a combatir el envejecimiento.  Favorece la salud cardiovascular y mejora la circulación.  Apoya la memoria y la función cerebral.  Ayuda a mantener las vías urinarias saludables.  Aporta energía natural y vitalidad.   Práctico, delicioso y fácil de consumir.   Presentación: 500 ml (10 botellas de 50 ml).', presentationVideo: 'video link' },
        { img: 'https://file.healthgreenworld.com/file/image/20260122/581970e8f0bf4d87966bcd5ba2301e76.png', title: 'CHOCO BLUE', desc: 'Sabor y nutrición para brindarte energía y bienestar en cada porción.', price: '$168.000COP', benefits: 'Rico en antioxidantes.  Aporta energía natura.  Mejora la concentración y la función mental.  Apoya el estado de ánimo.  Favorece la recuperación muscular.  Contribuye a la salud cardiovascular.  Bajo en grasa y fácil de preparar.', presentationVideo: 'https://youtube.com/shorts/6UNyLcYd9Yw' },
        { img: 'https://file.healthgreenworld.com/file/image/20260122/7eb46d1f424540ca97f57e26677bb8b6.png', title: 'CHOCO GANO', desc: 'Sabor único.', price: '$168.000COP', benefits: 'Rico en calcio, proteína, versátil en recetas.', presentationVideo: 'video link' },
    ],
    'cuidado-personal': [
        { img: 'https://file.healthgreenworld.com/file/image/20230629/6779aeb9a1da4d02967fbe81d6e5beaf.jpg', title: 'JABÓN DE TURMALINA', desc: 'Ayuda a desintoxicar la piel, mejorar circulación y rejuvenecer tu rostro', price: '$18.000COP', benefits: 'Cámara de alta resolución, batería de larga duración, conectividad 5G.', presentationVideo: 'https://file.healthgreenworld.com/file/image/vedio/20211128/233a6b093f0e43308ec826eebf2fcbf2.mp4' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/b6c814051aa74369a5ed8a48e719dc8f.jpg', title: 'JABÓN DE OLIVA', desc: 'Suave para la piel.', price: '$18.000COP', benefits: 'Ingredientes naturales, hidrata, aroma agradable.', video: 'https://www.youtube.com/watch?v=lsiJgpaCGEw' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/6ba421f03f66484ebc2d4ab25dd1aa78.jpg', title: 'CREMA DENTAL HERBS', desc: 'Libre de flúor y libre de triclosán.', price: '$30.000COP', benefits: 'Previene las caries.  Refresca el aliento y da sensación de frescura.  Actúa como antibacterial, antiviral y antiséptica (por los extractos herbales) para la salud bucal.  Mejora la capacidad de las encías para absorber nutrientes y ayuda con la inflamación o dolor de encías, y reduce el sangrado de encías.  Contiene extractos de hierbas chinas tradicionales (por ejemplo: extracto de madreselva — Lonicera caprifolium — y extracto de raíz de Isatis tintoria) que aportan antioxidantes, antiinflamatorios y antibacterianos.', presentationVideo: 'https://youtube.com/shorts/KQivcXk6YOE' },
        { img: 'https://file.healthgreenworld.com/file/image/20250815/28cad14ea0c349fe896dd535496f4c57.png', title: 'CREMA DENTAL TURMALINA BLANCA', desc: 'Higiene dental.', price: '$30.000COP', benefits: 'Cerdas suaves, elimina placa, fácil de usar.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20250815/4dcfba18ec2f418b95a788cd78051d9e.png', title: 'CREMA DENTAL TURMALINA NEGRA', desc: 'Disfruta de una sonrisa saludable.', price: '$30.000COP', benefits: 'Favorece el equilibrio del PH bucal.  Protección antibacteriana.  Reduce la inflamación y sensibilidad.  Dientes más blancos naturalmente.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20251229/f60440f8fbd747c9af861449d4abe1ed.jpg', title: 'CREMA DENTAL PROBIOTICOS', desc: 'Protección todo el día.', price: '$30.000COP', benefits: 'Antitranspirante, aroma fresco, piel suave.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/6dd8d7a3872e45b6930b8f43535a3fa7.jpg', title: 'PROTECTOR DIARIO', desc: 'Afeitado suave.', price: '$21.000COP', benefits: 'Cuchillas afiladas, piel protegida, cómodo mango.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20230628/7e7800464780468bab772d90ec7f3bd0.png', title: 'TOALLA SANITARIA DIA', desc: 'Limpieza efectiva.', price: '$21.000COP', benefits: 'Fórmula suave, espuma rica, fragancia refrescante.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/5d10d59695764f148450d0db6570b525.jpg', title: 'TOALLA SANITARIA NOCHE', desc: 'Hidrata la piel.', price: '$19.200COP', benefits: 'Absorción rápida, aroma delicado, piel nutrida.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/00b77a64958844b4b68306edb34e1c20.jpg', title: 'SMILIFE SHAMPOO DE KERATINA', desc: 'Devuélvele la vida a tu cabello con el poder de la keratina y los extractos naturales.', price: '$72.000COP', benefits: 'El Shampoo HGW está especialmente formulado para reparar, nutrir y fortalecer el cabello seco, maltratado o tratado químicamente.', presentationVideo: 'https://youtube.com/shorts/KNcBLO0HkDI' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/8aa1c79340cc406ebec6dd46f97dd870.jpg', title: 'SMILIFE GEL BAÑO DE TURMALINA', desc: 'Aliento fresco.', price: '$54.000COP', benefits: 'Elimina bacterias, fortalece encías, sabor mentolado.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20250710/ed4660af5f104271bb7ad675207631b6.jpg', title: 'DESODORANTE HOMBRE', desc: 'Protección fuerte y natural para hombres activos.', price: '$96.000COP', benefits: 'Controlan el mal olor eliminando bacterias. Permiten la transpiración natural (no tapan los poros). Ideal para uso diario. Ayudan a mantener la piel suave y saludable. Generalmente libres de químicos agresivos como aluminio y parabenos.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20250710/d5ff7d7380a54be2882b1f2a4310a4aa.png', title: 'DESODORANTE MUJER', desc: 'Cuidado delicado y natural que protege tu piel.', price: '$96.000COP', benefits: 'Controlan el mal olor eliminando bacterias. Permiten la transpiración natural (no tapan los poros). Ideal para uso diario. Ayudan a mantener la piel suave y saludable. Generalmente libres de químicos agresivos como aluminio y parabenos.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20250613/dbfa6ec77358478e81ede31f018d2c0d.jpg', title: 'PROTECTOR SOLAR', desc: 'Protección solar que también rejuvenece.', price: '$84.000COP', benefits: 'Este no es un protector solar común.  Además de proteger tu piel del sol, ayuda a rejuvenecerla día a día.  SMILIFE SPF 50+ PA+++.  Protege mientras cuida, mejora y mantiene tu piel con mejor apariencia.  Ayuda a mantener la piel más firme.  Contribuye a una apariencia más joven.  Ideal para el uso diario.', presentationVideo: 'VIDEO LINK' },

    ],
    accesorios: [
        { img: 'https://file.healthgreenworld.com/file/image/20210913/cffcf431b6544adfafa6ed6c15560994.jpg', title: 'COLGANTE DE PIEDRA ENERGÉTICA TURMALINA', desc: 'Cómoda, elegante y energética.', price: '$210.000COP', benefits: 'Tela transpirable, diseño moderno, fácil de lavar.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/4f587f3db2104f73a6e7fdeb8f63d79f.jpg', title: 'PROTECTOR DE CINTURA TURMALINA', desc: 'Duraderos y a la moda.', price: '$288.000COP', benefits: 'Ajuste perfecto, resistente, versátil para ocasiones.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/695151e2ca4c469b87ce987207afab80.jpg', title: 'PROTECTOR DE CUELLO TURMALINA', desc: 'Ideales para ejercicio.', price: '$66.000COP', benefits: 'Amortiguación, suela antideslizante, comodidad todo el día.', presentationVideo: 'https://www.youtube.com/shorts/nCy8pg67NKU' },
        { img: 'https://file.healthgreenworld.com/file/image/20250113/ca51c4f6b0b84224b7d559491363994e.jpg', title: 'PLANTILLAS DE TURMALINA TALLA 36/44', desc: '¡No más mala circulación!', price: '$36.000COP', benefits: 'Mejora la postura corporal.  Absorben el impacto.  Estimulan puntos del pie. Ayudan a reducir dolor y cansancio.    Favorecen la circulación.  Mayor comodidad.  Higiene y frescura.', presentationVideo: 'VIDEO LINK' },
    ],
    tecnologia: [
        { img: 'https://file.healthgreenworld.com/file/image/20250620/012ddeb8a8984b2e8d688fe46972fa66.jpg', title: 'WATERSON', desc: 'Hidratación de Nivel Superior.', price: '$390.000COP', benefits: 'Alcaliniza: Ayuda a neutralizar la acidez corporal. Purifica: Reduce la presencia de cloro y metales pesados. Mineraliza: Aporta magnesio, calcio y potasio de forma natural. Material: Acero inoxidable de grado alimenticio para máxima durabilidad.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/21bfa4981819496b81c263561bd72f3f.jpg', title: 'GENERADOR DE OZONO DIGITAL PARA USO DOMESTICO', desc: 'Mejora el ambiente de tu hogar de forma práctica y eficiente.', price: '$540.000COP', benefits: 'Purifica el aire.  Elimina malos olores.  Desinfecta superficies y ambientes.  Ayuda a purificar agua y alimentos.  Reduce el uso de químicos.  Mejora el ambiente del hogar u oficina.  Equipo práctico y fácil de usar.', presentationVideo: 'https://youtube.com/shorts/Zd_bd8OKrL8' },
        { img: 'https://file.healthgreenworld.com/file/image/20250121/d02cf524ef10490cb635a9563f636739.jpg', title: 'MASAJEADOR INFRAROJO DE CIRCULACION SANGUINEA', desc: 'Sonido de alta calidad.', price: '$4.200.000COP', benefits: 'Cancelación de ruido, batería de 20 horas, comodidad ergonómica.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20260121/5d6a642c4c5f40a4a8c014ee5d99dbbd.png', title: 'ALMOHADA MAGNÉTICA DE TURMALINA', desc: 'Ligera y versátil.', price: '$372.000COP', benefits: 'Pantalla táctil responsive, ligera, ideal para multimedia.', presentationVideo: 'VIDEO LINK' },
    ],
    'cosmetico': [
        { img: 'https://file.healthgreenworld.com/file/image/20230629/4f903204189b453182782e9bae3f109d.jpg', title: 'SMILIFE ESENCIA FACIAL DE ARANDANOS', desc: 'Para un look perfecto.', price: '$204.000COP', benefits: 'Cobertura natural, duradero, fácil aplicación.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/b072f213775f4a7c8c4489a1677b0af3.jpg', title: 'SMILIFE HUMECTANTE DE ARANDANOS', desc: 'Labios suaves.', price: '$126.000COP', benefits: 'Hidrata, color vibrante, protección UV.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/4f77821a5a734fbdb874953ed964aaf1.jpg', title: 'SMILIFE CONTORNO OJOS DE ARANDANOS', desc: 'Piel uniforme.', price: '$144.000COP', benefits: 'Cobertura perfecta, no comedogénica, mate finish.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/f99d5cb10c3947eebe0b742d75c4565e.jpg', title: 'SMILIFE TONIFICADOR FACIAL DE ARANDANOS', desc: 'Ojos destacados.', price: '$126.000COP', benefits: 'Volumen y longitud, resistente al agua, fácil remoción.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/bcd30a47df1243638298520367aa6228.jpg', title: 'SMILIFE LOCIÓN HUMECTANTE DE ARANDANOS', desc: 'Uñas perfectas.', price: '$162.000COP', benefits: 'Secado rápido, color duradero, brillo intenso.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/5c52b9c833f84da08c37ad090ab80cf6.jpg', title: 'SMILIFE LIMPIADOR FACIAL DE ARANDANOS', desc: 'Brillo dorado.', price: '$66.000COP', benefits: 'Protección SPF, bronceado natural, piel suave.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/cb0f0d2e154242869d2931dbc5c5647d.jpg', title: 'SMILIFE CREMA PARA MANOS DE ARANDANOS Y MIEL', desc: 'Tus manos hablan de ti... cuídalas con nutrición natural.', price: '$42.000COP', benefits: 'Combina los beneficios de la miel y los arándanos para hidratar, proteger y revitalizar la piel de tus manos.  Hidratación profunda y duradera.  Nutre y suaviza la piel seca.  Rica en antioxidantes naturales.  Ayuda a regenerar la piel.  Deja las manos suaves, protegidas y con agradable aroma.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/87d986e5f70b4b278bfcb256b72a530d.jpg', title: 'MINGDESHIJIA GEL CALMANTE', desc: 'Alivio y bienestar.', price: '$156.000COP', benefits: 'Nuestro gel calma, reduce la hinchazón y actúa como antioxidante. Mejora la circulación de energía y elimina la estasis.  FÓRMULA patentada de HGW PARA EL ALIVIO DEL DOLOR.', presentationVideo: 'https://youtube.com/shorts/OLFTw31Ypt4' },
        { img: 'https://file.healthgreenworld.com/file/image/20250710/11f75764ea7d4eceaf3aa3b68ab3388a.png', title: 'SMILIFE GEL HIDRATANTE ALOE VERA', desc: 'Refresca, calma y repara la piel.', price: '$24.000COP', benefits: 'Mega hidratación inmediata.  Efecto calmante.  Ayuda a reparar la piel.  Textura ligera, no grasosa.  Ideal para todo tipo de piel.', presentationVideo: 'VIDEO LINK' },
        { img: 'https://file.healthgreenworld.com/file/image/20230629/ebabed4ad3c846ecab03374ab36f8693.jpg', title: 'MASCARILLA DE ORO AZUL', desc: 'Piel más suave, firme y luminosa.', price: '$96.000COP', benefits: 'Hidratación profunda. Efecto rejuvenecedor.  Mejora la firmeza.  Aporta luminosidad.  Piel más suave al instante.', presentationVideo: 'VIDEO LINK' },
    ]
};

const categoryLabels = {
    [POPULAR_CATEGORY]: 'Más Populares',
    alimentos: 'Alimentos',
    'cuidado-personal': 'Cuidado Personal',
    accesorios: 'Accesorios',
    tecnologia: 'Equipo',
    cosmetico: 'Cosmético'
};

function getProductKey(product) {
    return `${product.category}::${product.title}`;
}

function getFirebaseProductKey(product) {
    return encodeURIComponent(getProductKey(product));
}

function getPurchaseCount(product) {
    const key = getFirebaseProductKey(product);
    return Number(sharedPurchases[key] || 0);
}

function registerPurchase(product) {
    if (!window.firebaseDb) {
        return;
    }

    const key = getFirebaseProductKey(product);
    const purchaseRef = window.firebaseDb.ref(`${FIREBASE_PURCHASES_PATH}/${key}`);

    purchaseRef.transaction(current => Number(current || 0) + 1);
}

function initSharedPurchasesSync() {
    if (!window.firebaseDb) {
        return;
    }

    window.firebaseDb.ref(FIREBASE_PURCHASES_PATH).on('value', snapshot => {
        sharedPurchases = snapshot.val() || {};
        renderProducts();
        applyCatalogFilters();
    });
}

function getPopularProducts(limit = POPULAR_PRODUCTS_LIMIT) {
    return [...products]
        .map(product => ({
            ...product,
            purchaseCount: getPurchaseCount(product)
        }))
        .sort((a, b) => b.purchaseCount - a.purchaseCount)
        .slice(0, limit);
}

Object.keys(productsConfig).forEach(category => {
    productsConfig[category] = productsConfig[category].map(product => {
        const sharedVideo = product.video || '';

        return {
            ...product,
            video: sharedVideo,
            presentationVideo: product.presentationVideo || sharedVideo,
            testimonialVideo: product.testimonialVideo || sharedVideo
        };
    });
});

const products = [];
Object.keys(productsConfig).forEach(category => {
    productsConfig[category].forEach(product => {
        products.push({ ...product, category });
    });
});

const productsSection = document.querySelector('.products');
const homeView = document.getElementById('home-view');
const catalogView = document.getElementById('catalog-view');
const detailsSection = document.getElementById('product-details');
const backBtn = document.getElementById('back-btn');
const detailImg = document.getElementById('detail-img');
const detailTitle = document.getElementById('detail-title');
const detailDesc = document.getElementById('detail-desc');
const detailPrice = document.getElementById('detail-price');
const detailBenefits = document.getElementById('detail-benefits');
const buyBtn = document.getElementById('buy-btn');
const detailBusinessBtn = document.getElementById('detail-business-btn');
const detailPresentationBtn = document.getElementById('detail-presentation-btn');
const detailTestimonialBtn = document.getElementById('detail-testimonial-btn');
const viewTabs = document.querySelectorAll('.view-tab');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('product-search');
const clearSearchBtn = document.getElementById('clear-search');
const noResults = document.getElementById('no-results');
const videoModal = document.getElementById('video-modal');
const modalVideo = document.getElementById('modal-video');
const modalTitle = document.getElementById('modal-title');
const closeVideoBtn = document.querySelector('.close-video-btn');
let activeCategory = 'all';
let activeSearchTerm = '';

function getWhatsAppLink(value, type = 'custom') {
    let message = value;

    if (type === 'cliente') {
        message = `Hola, quiero comprar ${value}.`;
    } else if (type === 'negocio') {
        message = value
            ? `Hola, quiero vender ${value} y conocer el negocio.`
            : 'Hola, quiero conocer el negocio y empezar a vender.';
    }

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function normalizeVideoUrl(url) {
    if (!url) return '';
    
    // Si es un URL vacío, placeholder o inválido
    if (url.toLowerCase().includes('video link') || url.toLowerCase().includes('no disponible')) {
        return '';
    }
    
    // Ya es un embed de YouTube
    if (url.includes('youtube.com/embed/')) {
        return url;
    }
    
    // URL de YouTube normal (watch?v=...)
    const watchMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    if (watchMatch) {
        return `https://www.youtube.com/embed/${watchMatch[1]}`;
    }
    
    // Si contiene un ID de video (11 caracteres con letras, números, guiones o subrayados)
    const idMatch = url.match(/([a-zA-Z0-9_-]{11})/);
    if (idMatch && url.includes('youtube')) {
        return `https://www.youtube.com/embed/${idMatch[1]}`;
    }
    
    // Retornar URL original (para archivos locales, videos hosted en otros lados, etc)
    return url;
}

function createProductCard(product, index) {
    const card = document.createElement('div');
    card.className = 'product';
    card.dataset.category = product.category;
    card.dataset.index = index;
    card.dataset.searchText = `${product.title} ${product.desc} ${product.benefits}`.toLowerCase();

    const presentationBtn = `<button class="presentation-btn" data-video="${product.presentationVideo || ''}" data-title="${product.title}">📹 Presentación</button>`;
    const testimonialBtn = `<button class="testimonial-btn" data-video="${product.testimonialVideo || ''}" data-title="${product.title}">🎥 Testimonio</button>`;

    card.innerHTML = `
        <img src="${product.img}" alt="${product.title}">
        <h3>${product.title}</h3>
        <p>${product.desc}</p>
        <p class="price">${product.price}</p>
        <div class="product-buttons">
            ${presentationBtn}
            ${testimonialBtn}
            <a href="${getWhatsAppLink(product.title, 'cliente')}" class="buy-direct-btn" target="_blank">🛒 Comprar</a>
        </div>
    `;

    return card;
}

function renderHomeSummary() {
    const categorySummary = Object.keys(productsConfig)
        .map(category => ({
            category,
            label: categoryLabels[category] || category,
            count: productsConfig[category].length
        }))
        .sort((a, b) => b.count - a.count);

    homeView.innerHTML = `
        <section class="summary-hero">
            <h2>PRODUCTOS QUE CAMBIAN VIDAS</h2>
            <p>Bienvenido a nuestro espacio de bienestar, salud y crecimiento.</p>
            <img class="hero-summary-image" src="https://scontent.fbog15-1.fna.fbcdn.net/v/t39.30808-6/514369571_726863563261219_3379070451451508588_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeEPpSwEPVQxzEACbjpnaWv9z-bS5X3UfEPP5tLlfdR8Q8HdvtJYlTRIjUY5dBoVE5BIWjPmWjTp_sGlLOY-XSSz&_nc_ohc=k3Ty4CqNR5QQ7kNvwGxeUw6&_nc_oc=AdoQ4aka0Wmq5aJJ3hiuoPIQ5XbnKU0nwM_jyDFmGcvdHwjuZOdf7qEoHw3NxU0qRg0&_nc_zt=23&_nc_ht=scontent.fbog15-1.fna&_nc_gid=4uaH9zm8QKbMAFnj7AFa4w&_nc_ss=7a3a8&oh=00_Af0e4ItIaW8KQV8SExMLtIXKHa7bEdK3Ve1Pjdo1tdcbNg&oe=69D897C7" alt="Producto destacado que cambia vidas">
        </section>
        <section class="summary-categories">
            <h3>Productos por categoría</h3>
            <div class="summary-category-grid">
                ${categorySummary.map(item => `
                    <article class="summary-category-item">
                        <h4>${item.label}</h4>
                        <p>${item.count} producto${item.count === 1 ? '' : 's'}</p>
                    </article>
                `).join('')}
            </div>
            <button id="go-to-catalog-btn" class="go-to-catalog-btn">Ver catálogo completo</button>
        </section>
        <section class="commitment-section">
            <div class="commitment-content">
                <h3>Nuestro compromiso</h3>
                <p>Estamos comprometidos con ofrecer productos de alta calidad que aporten valor real, bienestar y confianza a cada familia.</p>
            </div>
            <img class="commitment-image" src="https://hgwgolden.com/wp-content/uploads/2024/02/mision-empresa.webp" alt="Compromiso con productos de calidad">
        </section>
        <section class="home-video-section">
            <h3>Video destacado</h3>
            <video controls preload="metadata" class="home-video" poster="imagenes/lactiberry.jpg">
                <source src="https://file.healthgreenworld.com/file/image/vedio/20200615/7be09a0121634b8f9a8ff5d439ea3eab.mp4" type="video/mp4">
                Tu navegador no soporta la reproducción de video.
            </video>
        </section>
        <section class="social-section">
            <h3>Síguenos en redes sociales</h3>
            <div class="social-links">
                <a href="${getWhatsAppLink('Hola, quiero más información sobre los productos') }" class="social-btn social-whatsapp" target="_blank">WhatsApp</a>
                <a href="https://www.instagram.com/" class="social-btn social-instagram" target="_blank">Instagram</a>
                <a href="https://www.facebook.com/" class="social-btn social-facebook" target="_blank">Facebook</a>
            </div>
        </section>
        <section class="business-opportunity">
            <h2>💸 Genera ingresos con nosotros</h2>
            <p>Personas están creando ingresos desde su celular vendiendo estos productos.</p>
            <div class="business-actions">
                <a href="${getWhatsAppLink('', 'negocio')}" class="join-btn" target="_blank">🚀 Quiero empezar ahora</a>
            </div>
        </section>
    `;
}

function renderProducts() {
    productsSection.innerHTML = '';

    const popularProducts = getPopularProducts();
    if (popularProducts.length > 0) {
        const popularGroup = document.createElement('section');
        popularGroup.className = 'category-group';
        popularGroup.dataset.category = POPULAR_CATEGORY;

        const popularTitle = document.createElement('h2');
        popularTitle.className = 'category-title';
        popularTitle.textContent = categoryLabels[POPULAR_CATEGORY];

        const popularGroupProducts = document.createElement('div');
        popularGroupProducts.className = 'category-products';

        popularProducts.forEach(product => {
            const index = products.findIndex(p => p.title === product.title && p.category === product.category);
            popularGroupProducts.appendChild(createProductCard(product, index));
        });

        popularGroup.appendChild(popularTitle);
        popularGroup.appendChild(popularGroupProducts);
        productsSection.appendChild(popularGroup);
    }

    Object.keys(productsConfig).forEach(category => {
        const group = document.createElement('section');
        group.className = 'category-group';
        group.dataset.category = category;

        const title = document.createElement('h2');
        title.className = 'category-title';
        title.textContent = categoryLabels[category] || category;

        const groupProducts = document.createElement('div');
        groupProducts.className = 'category-products';

        productsConfig[category].forEach(product => {
            const index = products.findIndex(p => p.title === product.title && p.category === category);
            groupProducts.appendChild(createProductCard({ ...product, category }, index));
        });

        group.appendChild(title);
        group.appendChild(groupProducts);
        productsSection.appendChild(group);
    });
}

function filterProducts(category) {
    activeCategory = category;

    filterBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });

    applyCatalogFilters();
}

function applyCatalogFilters() {
    let visibleProducts = 0;

    document.querySelectorAll('.category-group').forEach(group => {
        const groupMatchesCategory = activeCategory === 'all' || group.dataset.category === activeCategory;
        let groupVisibleProducts = 0;

        group.querySelectorAll('.product').forEach(productCard => {
            const matchesSearch = !activeSearchTerm || productCard.dataset.searchText.includes(activeSearchTerm);
            const shouldShow = groupMatchesCategory && matchesSearch;

            productCard.style.display = shouldShow ? 'block' : 'none';

            if (shouldShow) {
                groupVisibleProducts += 1;
                visibleProducts += 1;
            }
        });

        group.style.display = groupVisibleProducts > 0 ? 'block' : 'none';
    });

    noResults.style.display = visibleProducts === 0 ? 'block' : 'none';
    clearSearchBtn.classList.toggle('hidden', !activeSearchTerm);
}

function setView(view) {
    const isHome = view === 'home';
    homeView.style.display = isHome ? 'block' : 'none';
    catalogView.style.display = isHome ? 'none' : 'block';
    detailsSection.style.display = 'none';
    productsSection.style.display = 'grid';

    viewTabs.forEach(tab => {
        const isActive = tab.dataset.view === view;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
    });
}

function openVideoModal(label, videoUrl, title) {
    const normalizedUrl = normalizeVideoUrl(videoUrl);
    
    if (!normalizedUrl) {
        alert(`Este ${label.toLowerCase()} no está disponible para este producto.`);
        return;
    }

    modalTitle.textContent = `${label}: ${title}`;
    modalVideo.src = normalizedUrl;
    videoModal.style.display = 'flex';
}

function openProductDetails(product) {
    detailImg.src = product.img;
    detailImg.alt = product.title;
    detailTitle.textContent = product.title;
    detailDesc.textContent = product.desc;
    detailPrice.textContent = product.price;
    detailBenefits.textContent = product.benefits;
    buyBtn.href = getWhatsAppLink(product.title, 'cliente');
    detailBusinessBtn.href = getWhatsAppLink(product.title, 'negocio');
    detailPresentationBtn.dataset.video = product.presentationVideo || '';
    detailPresentationBtn.dataset.title = product.title;
    detailTestimonialBtn.dataset.video = product.testimonialVideo || '';
    detailTestimonialBtn.dataset.title = product.title;

    productsSection.style.display = 'none';
    detailsSection.style.display = 'block';
}

function closeProductDetails() {
    detailsSection.style.display = 'none';
    productsSection.style.display = 'grid';
}

function initEvents() {
    viewTabs.forEach(tab => {
        tab.addEventListener('click', () => setView(tab.dataset.view));
    });

    homeView.addEventListener('click', event => {
        const goToCatalogButton = event.target.closest('#go-to-catalog-btn');
        if (goToCatalogButton) {
            setView('catalog');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => filterProducts(btn.dataset.category));
    });

    searchInput.addEventListener('input', event => {
        activeSearchTerm = event.target.value.trim().toLowerCase();
        applyCatalogFilters();
    });

    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        activeSearchTerm = '';
        applyCatalogFilters();
        searchInput.focus();
    });

    productsSection.addEventListener('click', event => {
        const buyButton = event.target.closest('.buy-direct-btn');
        if (buyButton) {
            const productCard = buyButton.closest('.product');
            const index = Number(productCard?.dataset.index);
            const product = products[index];

            if (product) {
                registerPurchase(product);
            }

            return;
        }

        if (event.target.closest('.product-buttons a')) {
            return;
        }

        const videoButton = event.target.closest('.presentation-btn, .testimonial-btn');
        if (videoButton) {
            const videoUrl = videoButton.dataset.video;
            const title = videoButton.dataset.title;
            const label = videoButton.classList.contains('presentation-btn') ? 'Presentación' : 'Testimonio';
            openVideoModal(label, videoUrl, title);
            return;
        }

        const productCard = event.target.closest('.product');
        if (!productCard) {
            return;
        }

        const index = Number(productCard.dataset.index);
        const product = products[index];
        if (product) {
            openProductDetails(product);
        }
    });

    backBtn.addEventListener('click', closeProductDetails);

    closeVideoBtn.addEventListener('click', () => {
        videoModal.style.display = 'none';
        modalVideo.src = '';
    });

    videoModal.addEventListener('click', event => {
        if (event.target === videoModal) {
            videoModal.style.display = 'none';
            modalVideo.src = '';
        }
    });

    detailPresentationBtn.addEventListener('click', () => {
        openVideoModal('Presentación', detailPresentationBtn.dataset.video, detailPresentationBtn.dataset.title);
    });

    detailTestimonialBtn.addEventListener('click', () => {
        openVideoModal('Testimonio', detailTestimonialBtn.dataset.video, detailTestimonialBtn.dataset.title);
    });

    buyBtn.addEventListener('click', () => {
        const product = products.find(item => item.title === detailTitle.textContent);
        if (product) {
            registerPurchase(product);
        }
    });
}

function init() {
    initSharedPurchasesSync();
    renderHomeSummary();
    renderProducts();
    filterProducts('all');
    initEvents();
    setView('home');
}

init();

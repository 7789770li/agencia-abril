// ============================================================
// i18n — 中西双语翻译数据
// ============================================================
const i18n = {
    zh: {
        nav: {
            logo: '四月旅行社 <span>Abril</span>',
            destino: '目的地',
            itinerario: '行程',
            transporte:'交通',
            alojamiento:'住宿',
            actividades:'活动',
            seguridad:'安全',
            contacto:'联系'
        },
        hero: {
            eyebrow: '厄瓜多尔 · 深度探索之旅',
            title: '四月旅行社',
            subtitle: 'Agencia de Viajes Abril',
            tagline: '穿行赤道腹地，邂逅地球原始野性',
            cta: '探索旅程',
            cta2: '查看行程',
            scroll: '向下滚动'
        },
        destino: {
            title: '四大核心目的地',
            subtitle: '一次旅程，穿越赤道，打卡厄瓜多尔最精华的四大旅行地标',
            card1: { title: '基多老城', desc: '联合国世界文化遗产，拉丁美洲保存最完好的殖民时期历史中心' },
            card2: { title: '赤道纪念碑', desc: '唯一横跨南北半球的标志性地标，体验双脚分踏两个半球的奇妙' },
            card3: { title: '亚马逊雨林', desc: '地球之肺腹地，Yasuní生物圈保护区，全球生物多样性最丰富区域' },
            card4: { title: '加拉帕戈斯群岛', desc: '物种进化天然实验室，达尔文灵感源泉，独一无二的野生动物天堂' }
        },
        itinerario: {
            title: '七日行程概览',
            subtitle: '从基多古城到亚马逊雨林深处，七天六夜沉浸式厄瓜多尔探索',
            day1: {
                title: '抵达基多 · 欢迎晚宴',
                item1: '搭乘国际航班飞往厄瓜多尔首都基多，享受专属机场接机服务',
                item2: '前往酒店办理入住，休整放松，缓解长途飞行疲惫',
                item3: '举办欢迎晚宴，品尝当地特色美食，领队讲解行程规则与安全须知',
                item4: '自由休整，适应高原气候与时差，调整身心状态'
            },
            day2: {
                title: '基多深度游：赤道纪念碑 & 老城人文',
                item1: '上午游览赤道纪念碑，体验横跨南北半球的独特仪式',
                item2: '享用安第斯特色风味午餐',
                item3: '下午漫游世界文化遗产基多老城区：国家誓言教堂 → Garcia Moreno街 → 主教宫 → 独立广场',
                item4: '傍晚返回酒店，整理行李，为次日亚马逊雨林行程做好准备'
            },
            day3: {
                title: '基多—科卡—亚马逊雨林探秘',
                item1: '清晨从基多乘车前往科卡小镇，沿途欣赏壮丽的安第斯山麓自然风光',
                item2: '抵达科卡后换乘内河船只，深入亚马逊雨林腹地',
                item3: '入住雨林特色木屋，当地向导讲解雨林环境与安全注意事项',
                item4: '观赏绝美雨林日落'
            },
            day45: {
                title: '亚马逊雨林深度探索',
                item1: '攀登雨林树冠观景塔，高空俯瞰万亩原始雨林，观测珍稀热带鸟类',
                item2: '探访鹦鹉粘土保护区，观赏成群野生鹦鹉集体觅食的自然奇观',
                item3: '走进原住民部落，沉浸式体验印第安民俗、传统手工艺、部落歌舞文化',
                item4: '独木舟河道探秘、夜间雨林巡猎，寻找凯门鳄、树蛙等独特夜行生物'
            },
            day67: {
                title: '雨林返程 · 返回基多 · 自由行 · 圆满返程',
                item1: '乘船离开雨林返回科卡，搭乘内陆航班飞回基多',
                item2: '酒店休整放松，自由采购旅行物资与厄瓜多尔特色伴手礼 (La Mariscal Artisan Market)',
                item3: '整理行李，专属专车接送至基多国际机场'
            }
        },
        transporte: {
            title: '交通方式',
            subtitle: '全程无缝衔接，从国际航班到雨林独木舟，立体交通网络覆盖',
            card1: { title: '国际航班', desc: '从全球主要城市直飞或转机至基多国际机场 (UIO)，合作航司包括 Iberia、KLM、LATAM 等' },
            card2: { title: '私人专车', desc: '基多市区及城际交通配备高端私车与专业司机，安第斯山麓风光尽收眼底' },
            card3: { title: '内河船只', desc: '科卡至雨林段换乘动力船，深入亚马逊水系网络，体验独特的水路进入方式' },
            card4: { title: '内陆航班', desc: '雨林返程搭乘内陆航班，1小时快速返回基多，省时高效，空中俯瞰安第斯山脉' }
        },
        alojamiento: {
            title: '住宿与美食',
            subtitle: '从殖民风情精品酒店到雨林生态木屋，从安第斯传统美食到亚马逊特色风味',
            acco: {
                title: '精选住宿',
                hotel1: 'Casa Gangotena 历史精品酒店',
                nights1: '基多 · 2晚',
                hotel1desc: '殖民风格建筑，现代舒适设施，安第斯山脉全景屋顶露台，步行可达各大景点',
                hotel2: 'Napo Wildlife Center 生态 Lodge',
                nights2: '亚马逊雨林 · 3晚',
                hotel2desc: '传统材料建造的丛林木屋，开放式观景阳台，太阳能供电，雨水收集系统',
                hotel3: '基多精品酒店（返程休整）',
                nights3: '基多 · 1晚',
                hotel3desc: '最后一晚舒适休整，整理行装，准备返程'
            },
            gastro: {
                title: '美食体验',
                meal1: '欢迎晚宴',
                meal1desc: '品尝厄瓜多尔地道菜肴：Locro de Papa安第斯浓汤、Ceviche de Chochos酸橘汁腌菜',
                meal2: '安第斯风味午餐',
                meal2desc: 'Hornado慢烤猪肉配玉米饼、Empanadas de Viento炸奶酪面饼等高地特色',
                meal3: '亚马逊特色风味',
                meal3desc: 'Maito de Pescado蕉叶烤鱼、热带水果盛宴、亚马逊河畔日落晚餐',
                meal4: '全程可持续餐饮',
                meal4desc: '优先选用本地有机食材，支持社区农业，践行绿色餐饮理念'
            }
        },
        actividades: {
            title: '活动与体验',
            subtitle: '每一次探索都是与自然的深度对话，每一项活动都是文化的沉浸体验',
            card1: '赤道仪式体验',
            card1desc: '双脚分踏南北半球，领取赤道证书',
            card2: '基多老城漫游',
            card2desc: '世界文化遗产步行探索，殖民建筑巡礼',
            card3: '树冠塔观景',
            card3desc: '40米高空俯瞰万亩雨林，珍稀鸟类观测',
            card4: '鹦鹉保护区',
            card4desc: '观赏成群野生鹦鹉集体觅食的自然奇观',
            card5: '原住民部落探访',
            card5desc: '沉浸式体验印第安民俗、传统手工艺与歌舞',
            card6: '独木舟河道探秘',
            card6desc: '寻找粉红河豚、巨型水獭等亚马逊特有生物',
            card7: '夜间雨林巡猎',
            card7desc: '寻找凯门鳄、树蛙、夜猴等独特夜行生物',
            card8: '亚马逊星空观测',
            card8desc: '远离光污染，南半球星空的极致震撼'
        },
        seguridad: {
            title: '安全与保障',
            subtitle: '全程守护，让每一次探索都安心无忧 — 专业保障，责任旅行',
            card1: {
                title: '全面旅行保险',
                li1: '旅行取消保险 — 100%退款保障',
                li2: '国际医疗保险 — 24/7全球覆盖',
                li3: '直升机紧急医疗撤离',
                li4: '行李丢失/被盗/损坏赔偿',
                li5: '航班延误及行程中断保障'
            },
            card2: {
                title: '安全协议体系',
                li1: '持证专业当地向导全程陪同',
                li2: '卫星电话 + GPS实时定位追踪',
                li3: '24小时紧急联系热线',
                li4: '急救包 + AED除颤仪配备',
                li5: '天气预警系统 + 应急预案'
            },
            card3: {
                title: '负责任旅游承诺',
                li1: '零一次性塑料使用，全程环保',
                li2: '2%收入捐赠亚马逊雨林保护',
                li3: '雇佣当地向导，支持原住民社区',
                li4: '严格遵循保护区生态规范',
                li5: '优先采购本地有机食材与产品'
            }
        },
        marketing: {
            title: '品牌与营销',
            subtitle: '四月旅行社 — 让每一次出发，都成为一首写给地球的情诗',
            slogan: '穿行赤道腹地，邂逅地球原始野性',
            attr: '— 四月旅行社品牌口号',
            audience: {
                title: '🎯 目标受众',
                desc: '25-55岁自然爱好者、文化探索者、摄影发烧友、蜜月旅行者 — 追求深度体验与个性化服务的高品质旅行者'
            },
            channels: {
                title: '📱 数字渠道矩阵'
            }
        },
        contacto: {
            title: '联系我们',
            subtitle: '准备好开启你的厄瓜多尔梦幻旅程了吗？',
            form: {
                name: '姓名',
                email: '邮箱',
                subject: '主题',
                message: '留言',
                submit: '发送消息'
            },
            info: {
                address: { title: '地址' },
                email: { title: '邮箱' },
                phone: { title: '电话 / WhatsApp' },
                hours: { title: '客服时间', text: '周一至周日 9:00-21:00 (GMT-5)' }
            }
        },
        footer: {
            tagline: '穿行赤道腹地，邂逅地球原始野性',
            project: '西班牙语外教课期末项目 · Proyecto Final de Turismo'
        }
    },

    es: {
        nav: {
            logo: 'Agencia Abril <span>Viajes</span>',
            destino: 'Destino',
            itinerario: 'Itinerario',
            transporte:'Transporte',
            alojamiento:'Alojamiento',
            actividades:'Actividades',
            seguridad:'Seguridad',
            contacto:'Contacto'
        },
        hero: {
            eyebrow: 'Ecuador · Viaje de Exploración',
            title: 'Agencia de Viajes Abril',
            subtitle: '四月旅行社',
            tagline: 'Adéntrate en el corazón del ecuador y descubre la naturaleza salvaje del planeta',
            cta: 'Explorar Viaje',
            cta2: 'Ver Itinerario',
            scroll: 'Desplazar'
        },
        destino: {
            title: 'Cuatro Destinos Esenciales',
            subtitle: 'Un solo viaje para descubrir los cuatro destinos más emblemáticos de Ecuador',
            card1: { title: 'Casco Antiguo de Quito', desc: 'Patrimonio Cultural de la Humanidad por la UNESCO, el centro histórico colonial mejor conservado de América Latina' },
            card2: { title: 'Monumento a la Mitad del Mundo', desc: 'El emblemático punto donde puedes pisar los dos hemisferios simultáneamente' },
            card3: { title: 'Selva Amazónica', desc: 'Corazón del pulmón del planeta, Reserva de Biosfera Yasuní, una de las zonas de mayor biodiversidad del mundo' },
            card4: { title: 'Islas Galápagos', desc: 'Laboratorio natural de la evolución, fuente de inspiración de Darwin, paraíso único de vida silvestre' }
        },
        itinerario: {
            title: 'Itinerario de 7 Días',
            subtitle: 'Desde el casco antiguo de Quito hasta la profundidad de la selva amazónica, 7 días y 6 noches de exploración ecuatoriana inmersiva',
            day1: {
                title: 'Llegada a Quito · Cena de Bienvenida',
                item1: 'Vuelo internacional hacia Quito, capital de Ecuador, con servicio privado de recepción en el aeropuerto',
                item2: 'Traslado al hotel para check-in y descanso después del largo viaje aéreo',
                item3: 'Cena de bienvenida con gastronomía local. El guía explicará las normas del viaje, medidas de seguridad y costumbres regionales',
                item4: 'Tiempo libre para adaptarse al clima de altura y al desfase horario'
            },
            day2: {
                title: 'Tour por Quito: Mitad del Mundo y Centro Histórico',
                item1: 'Visita matutina al Monumento de la Mitad del Mundo, experiencia única de cruzar los dos hemisferios',
                item2: 'Almuerzo con platos típicos andinos',
                item3: 'Paseo por el Centro Histórico de Quito: Basílica del Voto Nacional → Calle Garcia Moreno → Palacio Arzobispal → Plaza Grande',
                item4: 'Regreso al hotel al atardecer y preparación de equipaje para la expedición a la selva amazónica'
            },
            day3: {
                title: 'Quito – Coca – Entrada a la Selva Amazónica',
                item1: 'Salida temprana desde Quito hacia el pueblo de Coca, disfrutando de los paisajes montañosos de los Andes',
                item2: 'Llegada a Coca y embarque en lanchas fluviales para adentrarse en el corazón de la selva amazónica',
                item3: 'Estancia en cabañas típicas de la selva. El guía local brindará charla sobre el entorno natural y normas de seguridad',
                item4: 'Disfrute del atardecer selvático'
            },
            day45: {
                title: 'Exploración Profunda de la Selva Amazónica',
                item1: 'Subida a la torre de copas arbóreas para contemplar la inmensidad de la selva y observar aves tropicales exóticas',
                item2: 'Visita al área protegida de loros lamedores de arcilla para presenciar el espectáculo natural de bandadas silvestres alimentándose',
                item3: 'Visita a comunidad indígena para conocer sus tradiciones, artesanía ancestral, música y danzas tribales',
                item4: 'Recorrido en canoa por el río y excursión nocturna para avistar fauna selvática como caimanes y ranas arbóreas'
            },
            day67: {
                title: 'Retorno a Quito · Tiempo Libre · Regreso Final',
                item1: 'Salida de la selva hacia Coca y vuelo doméstico de regreso a Quito',
                item2: 'Descanso en el hotel y tiempo libre para comprar insumos de viaje y souvenirs típicos (La Mariscal Artisan Market)',
                item3: 'Organización de equipaje y traslado privado al Aeropuerto Internacional de Quito'
            }
        },
        transporte: {
            title: 'Medios de Transporte',
            subtitle: 'Conexión integral desde vuelos internacionales hasta canoas selváticas, una red de transporte tridimensional',
            card1: { title: 'Vuelo Internacional', desc: 'Vuelos directos o con escala desde las principales ciudades del mundo al Aeropuerto Internacional de Quito (UIO). Aerolíneas asociadas: Iberia, KLM, LATAM, etc.' },
            card2: { title: 'Vehículo Privado', desc: 'Traslados urbanos e interurbanos en Quito con vehículos de alta gama y chófer profesional, disfrutando del paisaje montañoso andino' },
            card3: { title: 'Lancha Fluvial', desc: 'Embarque en lanchas motorizadas en el tramo Coca-Selva, adentrándose en la red fluvial amazónica de forma única' },
            card4: { title: 'Vuelo Doméstico', desc: 'Regreso desde la selva en vuelo interno de 1 hora a Quito, eficiente y con vistas aéreas de la Cordillera de los Andes' }
        },
        alojamiento: {
            title: 'Alojamiento y Gastronomía',
            subtitle: 'Desde hoteles boutique coloniales hasta lodges ecológicos en la selva, desde la cocina tradicional andina hasta los sabores amazónicos',
            acco: {
                title: 'Alojamiento Seleccionado',
                hotel1: 'Hotel Boutique Histórico Casa Gangotena',
                nights1: 'Quito · 2 noches',
                hotel1desc: 'Arquitectura de estilo colonial, comodidades modernas, terraza panorámica con vistas a los Andes, a poca distancia de los principales lugares de interés',
                hotel2: 'Napo Wildlife Center - Lodge Ecológico',
                nights2: 'Selva Amazónica · 3 noches',
                hotel2desc: 'Cabañas selváticas construidas con materiales tradicionales, balcones abiertos con vistas, energía solar, sistema de recolección de agua de lluvia',
                hotel3: 'Hotel Boutique en Quito (Descanso de regreso)',
                nights3: 'Quito · 1 noche',
                hotel3desc: 'Última noche de descanso confortable, preparación del equipaje para el viaje de regreso'
            },
            gastro: {
                title: 'Experiencia Gastronómica',
                meal1: 'Cena de Bienvenida',
                meal1desc: 'Degustación de platos auténticos ecuatorianos: Locro de Papa (sopa cremosa andina), Ceviche de Chochos (altramuces en escabeche)',
                meal2: 'Almuerzo de Sabores Andinos',
                meal2desc: 'Hornado (cerdo asado lentamente con tortillas de maíz), Empanadas de Viento (empanadillas de queso fritas) y otras especialidades de altura',
                meal3: 'Sabores Amazónicos',
                meal3desc: 'Maito de Pescado (pescado asado en hoja de plátano), banquete de frutas tropicales, cena al atardecer junto al río amazónico',
                meal4: 'Gastronomía Sostenible',
                meal4desc: 'Priorización de ingredientes orgánicos locales, apoyo a la agricultura comunitaria, prácticas de alimentación ecológica en todo el recorrido'
            }
        },
        actividades: {
            title: 'Actividades y Experiencias',
            subtitle: 'Cada exploración es un diálogo profundo con la naturaleza, cada actividad es una inmersión cultural',
            card1: 'Experiencia en la Línea Equinoccial',
            card1desc: 'Pisar los dos hemisferios a la vez, obtener el certificado ecuatorial',
            card2: 'Paseo por el Centro Histórico',
            card2desc: 'Recorrido a pie por el Patrimonio de la Humanidad, tour de arquitectura colonial',
            card3: 'Torre de Copas Arbóreas',
            card3desc: 'Vista panorámica de la selva desde 40m de altura, observación de aves exóticas',
            card4: 'Reserva de Loros',
            card4desc: 'Espectáculo natural de bandadas de loros silvestres alimentándose en la arcilla',
            card5: 'Visita a Comunidad Indígena',
            card5desc: 'Experiencia inmersiva en tradiciones indígenas, artesanía ancestral y danzas tribales',
            card6: 'Exploración en Canoa',
            card6desc: 'Búsqueda de delfines rosados, nutrias gigantes y otras especies únicas del Amazonas',
            card7: 'Excursión Nocturna en la Selva',
            card7desc: 'Avistamiento de caimanes, ranas arbóreas, monos nocturnos y otras criaturas nocturnas',
            card8: 'Observación Estelar Amazónica',
            card8desc: 'Lejos de la contaminación lumínica, la impresionante vista del cielo estrellado del hemisferio sur'
        },
        seguridad: {
            title: 'Seguridad y Protección',
            subtitle: 'Protección integral para que cada exploración sea tranquila — seguridad profesional, turismo responsable',
            card1: {
                title: 'Seguro de Viaje Completo',
                li1: 'Seguro de cancelación — reembolso del 100%',
                li2: 'Seguro médico internacional — cobertura global 24/7',
                li3: 'Evacuación médica de emergencia en helicóptero',
                li4: 'Compensación por pérdida/robo/daño de equipaje',
                li5: 'Cobertura por retraso de vuelo e interrupción del viaje'
            },
            card2: {
                title: 'Protocolos de Seguridad',
                li1: 'Guías locales profesionales certificados durante todo el recorrido',
                li2: 'Teléfono satelital + seguimiento GPS en tiempo real',
                li3: 'Línea directa de emergencia 24 horas',
                li4: 'Botiquín médico + desfibrilador AED a bordo',
                li5: 'Sistema de alerta meteorológica + plan de emergencia'
            },
            card3: {
                title: 'Compromiso de Turismo Responsable',
                li1: 'Cero plásticos de un solo uso, protección ambiental integral',
                li2: 'Donación del 2% de los ingresos a la protección de la selva amazónica',
                li3: 'Empleo de guías locales, apoyo a las comunidades indígenas',
                li4: 'Cumplimiento estricto de las normas ecológicas de las reservas',
                li5: 'Priorización de ingredientes orgánicos y productos locales'
            }
        },
        marketing: {
            title: 'Marca y Marketing',
            subtitle: 'Agencia de Viajes Abril — Que cada partida se convierta en un poema de amor a la Tierra',
            slogan: 'Adéntrate en el corazón del ecuador y descubre la naturaleza salvaje del planeta',
            attr: '— Eslogan oficial de Agencia de Viajes Abril',
            audience: {
                title: '🎯 Público Objetivo',
                desc: 'Amantes de la naturaleza, exploradores culturales, entusiastas de la fotografía, viajeros de luna de miel de 25-55 años — viajeros de alta calidad que buscan experiencias profundas y servicios personalizados'
            },
            channels: {
                title: '📱 Canales Digitales'
            }
        },
        contacto: {
            title: 'Contáctanos',
            subtitle: '¿Listo para comenzar tu viaje de ensueño por Ecuador?',
            form: {
                name: 'Nombre',
                email: 'Correo electrónico',
                subject: 'Asunto',
                message: 'Mensaje',
                submit: 'Enviar Mensaje'
            },
            info: {
                address: { title: 'Dirección' },
                email: { title: 'Correo' },
                phone: { title: 'Teléfono / WhatsApp' },
                hours: { title: 'Horario', text: 'Lunes a Domingo 9:00-21:00 (GMT-5)' }
            }
        },
        footer: {
            tagline: 'Adéntrate en el corazón del ecuador y descubre la naturaleza salvaje del planeta',
            project: 'Proyecto Final de Turismo · 西班牙语外教课期末项目'
        }
    }
};

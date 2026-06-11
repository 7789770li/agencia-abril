// ============================================================
// 四月旅行社 — 组员可编辑模块系统 v2
// No password · Direct module select · Photo support
// ============================================================

(function () {
    'use strict';

    // ============================================================
    // MODULE AUTH CONFIG (no password needed)
    // ============================================================
    const MODULE_AUTH = {
        'destino':     { member: '组员一 / Miembro 1', modules: ['destino', 'transporte'] },
        'transporte':  { member: '组员一 / Miembro 1', modules: ['destino', 'transporte'] },
        'alojamiento': { member: '组员二 / Miembro 2', modules: ['alojamiento'] },
        'actividades': { member: '组员三 / Miembro 3', modules: ['actividades'] },
        'seguridad':   { member: '组员四 / Miembro 4', modules: ['seguridad', 'marketing', 'contacto'] },
        'marketing':   { member: '组员四 / Miembro 4', modules: ['seguridad', 'marketing', 'contacto'] },
        'contacto':    { member: '组员四 / Miembro 4', modules: ['seguridad', 'marketing', 'contacto'] },
    };

    // ============================================================
    // STATE
    // ============================================================
    let currentMember = null;
    let unlockedModules = [];

    // ============================================================
    // DOM ELEMENTS
    // ============================================================
    const fab = document.getElementById('editorFab');
    const passwordModal = document.getElementById('passwordModal');
    const passwordModalClose = document.getElementById('passwordModalClose');
    const moduleSelectCards = document.getElementById('moduleSelectCards');

    const editPanelModal = document.getElementById('editPanelModal');
    const editPanelClose = document.getElementById('editPanelClose');
    const editPanelTitle = document.getElementById('editPanelTitle');
    const editPanelMember = document.getElementById('editPanelMember');
    const editPanelBody = document.getElementById('editPanelBody');
    const editPanelSave = document.getElementById('editPanelSave');
    const editPanelReset = document.getElementById('editPanelReset');

    const toast = document.getElementById('toast');

    // ============================================================
    // MODULE EDITABLE FIELDS
    // ============================================================
    const MODULE_FIELDS = {
        destino: {
            title: '目的地简介 / Destino',
            hasImage: true,
            imageKey: 'destino_module_image',
            fields: [
                { key: 'destino.title', label: '模块标题' },
                { key: 'destino.subtitle', label: '模块副标题' },
                { key: 'destino.card1.title', label: '卡片1 — 标题' },
                { key: 'destino.card1.desc', label: '卡片1 — 描述', type: 'textarea' },
                { key: 'destino.card2.title', label: '卡片2 — 标题' },
                { key: 'destino.card2.desc', label: '卡片2 — 描述', type: 'textarea' },
                { key: 'destino.card3.title', label: '卡片3 — 标题' },
                { key: 'destino.card3.desc', label: '卡片3 — 描述', type: 'textarea' },
                { key: 'destino.card4.title', label: '卡片4 — 标题' },
                { key: 'destino.card4.desc', label: '卡片4 — 描述', type: 'textarea' },
            ]
        },
        transporte: {
            title: '交通方式 / Transporte',
            hasImage: true,
            imageKey: 'transporte_module_image',
            fields: [
                { key: 'transporte.title', label: '模块标题' },
                { key: 'transporte.subtitle', label: '模块副标题' },
                { key: 'transporte.card1.title', label: '卡片1 — 国际航班' },
                { key: 'transporte.card1.desc', label: '卡片1 — 描述', type: 'textarea' },
                { key: 'transporte.card2.title', label: '卡片2 — 私人专车' },
                { key: 'transporte.card2.desc', label: '卡片2 — 描述', type: 'textarea' },
                { key: 'transporte.card3.title', label: '卡片3 — 内河船只' },
                { key: 'transporte.card3.desc', label: '卡片3 — 描述', type: 'textarea' },
                { key: 'transporte.card4.title', label: '卡片4 — 内陆航班' },
                { key: 'transporte.card4.desc', label: '卡片4 — 描述', type: 'textarea' },
            ]
        },
        alojamiento: {
            title: '住宿与餐饮 / Alojamiento y Gastronomía',
            hasImage: true,
            imageKey: 'alojamiento_module_image',
            fields: [
                { key: 'alojamiento.title', label: '模块标题' },
                { key: 'alojamiento.subtitle', label: '模块副标题' },
                { key: 'alojamiento.acco.title', label: '住宿区块标题' },
                { key: 'alojamiento.acco.hotel1', label: '酒店1 — 名称' },
                { key: 'alojamiento.acco.hotel1desc', label: '酒店1 — 描述', type: 'textarea' },
                { key: 'alojamiento.acco.hotel2', label: '酒店2 — 名称' },
                { key: 'alojamiento.acco.hotel2desc', label: '酒店2 — 描述', type: 'textarea' },
                { key: 'alojamiento.gastro.title', label: '美食区块标题' },
                { key: 'alojamiento.gastro.meal1', label: '美食1 — 名称' },
                { key: 'alojamiento.gastro.meal1desc', label: '美食1 — 描述', type: 'textarea' },
                { key: 'alojamiento.gastro.meal2', label: '美食2 — 名称' },
                { key: 'alojamiento.gastro.meal2desc', label: '美食2 — 描述', type: 'textarea' },
                { key: 'alojamiento.gastro.meal3', label: '美食3 — 名称' },
                { key: 'alojamiento.gastro.meal3desc', label: '美食3 — 描述', type: 'textarea' },
            ]
        },
        actividades: {
            title: '活动与文化 / Actividades',
            hasImage: true,
            imageKey: 'actividades_module_image',
            fields: [
                { key: 'actividades.title', label: '模块标题' },
                { key: 'actividades.subtitle', label: '模块副标题' },
                { key: 'actividades.card1', label: '活动1 — 标题' },
                { key: 'actividades.card1desc', label: '活动1 — 描述', type: 'textarea' },
                { key: 'actividades.card2', label: '活动2 — 标题' },
                { key: 'actividades.card2desc', label: '活动2 — 描述', type: 'textarea' },
                { key: 'actividades.card3', label: '活动3 — 标题' },
                { key: 'actividades.card3desc', label: '活动3 — 描述', type: 'textarea' },
                { key: 'actividades.card4', label: '活动4 — 标题' },
                { key: 'actividades.card4desc', label: '活动4 — 描述', type: 'textarea' },
                { key: 'actividades.card5', label: '活动5 — 标题' },
                { key: 'actividades.card5desc', label: '活动5 — 描述', type: 'textarea' },
                { key: 'actividades.card6', label: '活动6 — 标题' },
                { key: 'actividades.card6desc', label: '活动6 — 描述', type: 'textarea' },
                { key: 'actividades.card7', label: '活动7 — 标题' },
                { key: 'actividades.card7desc', label: '活动7 — 描述', type: 'textarea' },
                { key: 'actividades.card8', label: '活动8 — 标题' },
                { key: 'actividades.card8desc', label: '活动8 — 描述', type: 'textarea' },
            ]
        },
        seguridad: {
            title: '安全与保障 / Seguridad',
            hasImage: true,
            imageKey: 'seguridad_module_image',
            fields: [
                { key: 'seguridad.title', label: '模块标题' },
                { key: 'seguridad.subtitle', label: '模块副标题' },
                { key: 'seguridad.card1.title', label: '卡片1 — 保险标题' },
                { key: 'seguridad.card1.li1', label: '保险 — 第1条' },
                { key: 'seguridad.card1.li2', label: '保险 — 第2条' },
                { key: 'seguridad.card1.li3', label: '保险 — 第3条' },
                { key: 'seguridad.card1.li4', label: '保险 — 第4条' },
                { key: 'seguridad.card1.li5', label: '保险 — 第5条' },
                { key: 'seguridad.card2.title', label: '卡片2 — 安全标题' },
                { key: 'seguridad.card2.li1', label: '安全 — 第1条' },
                { key: 'seguridad.card2.li2', label: '安全 — 第2条' },
                { key: 'seguridad.card2.li3', label: '安全 — 第3条' },
                { key: 'seguridad.card2.li4', label: '安全 — 第4条' },
                { key: 'seguridad.card2.li5', label: '安全 — 第5条' },
                { key: 'seguridad.card3.title', label: '卡片3 — 责任旅游标题' },
                { key: 'seguridad.card3.li1', label: '责任 — 第1条' },
                { key: 'seguridad.card3.li2', label: '责任 — 第2条' },
                { key: 'seguridad.card3.li3', label: '责任 — 第3条' },
                { key: 'seguridad.card3.li4', label: '责任 — 第4条' },
                { key: 'seguridad.card3.li5', label: '责任 — 第5条' },
            ]
        },
        marketing: {
            title: '品牌与营销 / Marketing',
            hasImage: true,
            imageKey: 'marketing_module_image',
            fields: [
                { key: 'marketing.title', label: '模块标题' },
                { key: 'marketing.subtitle', label: '模块副标题' },
                { key: 'marketing.slogan', label: '品牌口号 (中文)' },
                { key: 'marketing.attr', label: '口号署名' },
                { key: 'marketing.audience.title', label: '目标受众标题' },
                { key: 'marketing.audience.desc', label: '目标受众描述', type: 'textarea' },
                { key: 'marketing.channels.title', label: '渠道标题' },
            ]
        },
        contacto: {
            title: '联系方式 / Contacto',
            hasImage: false,
            imageKey: null,
            fields: [
                { key: 'contacto.title', label: '模块标题' },
                { key: 'contacto.subtitle', label: '模块副标题' },
                { key: 'contacto.form.name', label: '表单 — 姓名字段' },
                { key: 'contacto.form.email', label: '表单 — 邮箱字段' },
                { key: 'contacto.form.subject', label: '表单 — 主题字段' },
                { key: 'contacto.form.message', label: '表单 — 留言字段' },
                { key: 'contacto.form.submit', label: '表单 — 提交按钮' },
                { key: 'contacto.info.address.title', label: '联系信息 — 地址' },
                { key: 'contacto.info.email.title', label: '联系信息 — 邮箱' },
                { key: 'contacto.info.phone.title', label: '联系信息 — 电话' },
                { key: 'contacto.info.hours.title', label: '联系信息 — 时间' },
                { key: 'contacto.info.hours.text', label: '联系信息 — 时间内容' },
            ]
        },
    };

    // ============================================================
    // LOCAL STORAGE HELPERS
    // ============================================================
    function getStorageKey(moduleId) {
        return 'abril-module-' + moduleId;
    }

    function loadModuleEdits(moduleId) {
        try {
            const raw = localStorage.getItem(getStorageKey(moduleId));
            return raw ? JSON.parse(raw) : {};
        } catch (e) { return {}; }
    }

    function saveModuleEdits(moduleId, data) {
        try {
            localStorage.setItem(getStorageKey(moduleId), JSON.stringify(data));
            return true;
        } catch (e) { return false; }
    }

    function resetModuleEdits(moduleId) {
        localStorage.removeItem(getStorageKey(moduleId));
    }

    // ============================================================
    // TOAST
    // ============================================================
    function showToast(message, type) {
        if (!toast) return;
        type = type || 'success';
        toast.textContent = message;
        toast.className = 'toast ' + type + ' visible';
        clearTimeout(toast._timeout);
        toast._timeout = setTimeout(function () { toast.classList.remove('visible'); }, 3000);
    }

    // ============================================================
    // MODAL HELPERS
    // ============================================================
    function openModal(modal) { modal.classList.add('active'); }
    function closeModal(modal) { modal.classList.remove('active'); }
    function closeAllModals() {
        [passwordModal, editPanelModal].forEach(function (m) { if (m) closeModal(m); });
    }

    // ============================================================
    // AUTH — Direct module login (no password)
    // ============================================================
    function handleLogin(moduleId) {
        var auth = MODULE_AUTH[moduleId];
        if (!auth) return;

        currentMember = auth.member;
        unlockedModules = auth.modules;

        closeModal(passwordModal);
        updateEditButtons();
        updateFabState();

        showToast('✅ 欢迎，' + auth.member + '！你现在可以编辑负责的模块了。', 'success');
    }

    function handleLogout() {
        currentMember = null;
        unlockedModules = [];
        updateEditButtons();
        updateFabState();
        showToast('👋 已退出编辑模式 / Sesión cerrada', 'success');
    }

    // ============================================================
    // EDIT BUTTONS ON SECTIONS
    // ============================================================
    function updateEditButtons() {
        document.querySelectorAll('.section-edit-btn').forEach(function (btn) { btn.remove(); });
        if (!currentMember || unlockedModules.length === 0) return;

        unlockedModules.forEach(function (moduleId) {
            var section = document.querySelector('[data-module="' + moduleId + '"]');
            if (!section) return;
            section.style.position = 'relative';

            var btn = document.createElement('button');
            btn.className = 'section-edit-btn visible';
            btn.title = '编辑模块: ' + moduleId;
            btn.innerHTML = '✏️';
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                openEditPanel(moduleId);
            });
            section.appendChild(btn);
        });
    }

    function updateFabState() {
        if (currentMember) {
            fab.classList.add('logged-in');
            fab.title = '已登录: ' + currentMember + ' | 点击切换/退出';
        } else {
            fab.classList.remove('logged-in');
            fab.title = '组员编辑入口 / Acceso de Edición';
        }
    }

    // ============================================================
    // EDIT PANEL
    // ============================================================
    function getNestedValue(obj, path) {
        return path.split('.').reduce(function (o, k) {
            return (o && typeof o === 'object') ? o[k] : undefined;
        }, obj);
    }

    function openEditPanel(moduleId) {
        var moduleConfig = MODULE_FIELDS[moduleId];
        if (!moduleConfig) return;

        var savedEdits = loadModuleEdits(moduleId);
        var auth = MODULE_AUTH[moduleId];

        editPanelTitle.textContent = '编辑：' + moduleConfig.title;
        editPanelMember.textContent = '编辑者: ' + (auth ? auth.member : '');
        editPanelBody.innerHTML = '';

        // ---- Image field (optional) ----
        if (moduleConfig.hasImage && moduleConfig.imageKey) {
            var imgGroup = document.createElement('div');
            imgGroup.className = 'edit-field-group';
            imgGroup.style.borderBottom = '2px solid var(--coral)';

            var imgLabel = document.createElement('span');
            imgLabel.className = 'edit-field-label';
            imgLabel.textContent = '🖼️ 模块照片（可选 / Opcional）';
            imgGroup.appendChild(imgLabel);

            var imgHint = document.createElement('span');
            imgHint.className = 'edit-field-key';
            imgHint.textContent = '粘贴图片URL或上传本地图片路径，留空则使用默认布局';
            imgGroup.appendChild(imgHint);

            var imgInput = document.createElement('input');
            imgInput.type = 'text';
            imgInput.placeholder = '输入图片URL，如 images/foto.jpg 或 https://...';
            imgInput.value = savedEdits[moduleConfig.imageKey] || '';
            imgInput.dataset.imageKey = moduleConfig.imageKey;
            imgInput.style.cssText = 'width:100%;padding:0.6rem 0.8rem;border:1.5px solid var(--line);border-radius:10px;font-size:0.85rem;background:rgba(255,255,255,0.6);outline:none;margin-bottom:0.5rem;';
            imgInput.addEventListener('input', function () {
                updateImagePreview(preview, imgInput.value);
            });
            imgGroup.appendChild(imgInput);

            var preview = document.createElement('div');
            preview.className = 'edit-image-preview';
            preview.textContent = '图片预览';
            if (savedEdits[moduleConfig.imageKey]) {
                preview.style.backgroundImage = 'url(' + savedEdits[moduleConfig.imageKey] + ')';
                preview.classList.add('has-image');
                preview.textContent = '';
            }
            imgGroup.appendChild(preview);

            editPanelBody.appendChild(imgGroup);
        }

        // ---- Text fields ----
        var defaultZH = (typeof i18n !== 'undefined' && i18n.zh) ? i18n.zh : {};
        var defaultES = (typeof i18n !== 'undefined' && i18n.es) ? i18n.es : {};

        moduleConfig.fields.forEach(function (field) {
            var savedZH = savedEdits[field.key] ? savedEdits[field.key].zh : '';
            var savedES = savedEdits[field.key] ? savedEdits[field.key].es : '';
            var defZH = getNestedValue(defaultZH, field.key) || '';
            var defES = getNestedValue(defaultES, field.key) || '';
            var currentZH = savedZH || defZH;
            var currentES = savedES || defES;
            var isTextarea = field.type === 'textarea';

            var group = document.createElement('div');
            group.className = 'edit-field-group';
            if (isTextarea) group.style.borderBottom = '1px dashed var(--line)';

            var label = document.createElement('span');
            label.className = 'edit-field-label';
            label.textContent = field.label;
            group.appendChild(label);

            var keySpan = document.createElement('span');
            keySpan.className = 'edit-field-key';
            keySpan.textContent = field.key;
            group.appendChild(keySpan);

            var row = document.createElement('div');
            row.className = 'edit-field-row';

            // ZH
            var zhWrap = document.createElement('div');
            var zhLabel = document.createElement('label');
            zhLabel.textContent = '🇨🇳 中文';
            zhWrap.appendChild(zhLabel);
            var zhInput;
            if (isTextarea) { zhInput = document.createElement('textarea'); zhInput.rows = 2; }
            else { zhInput = document.createElement('input'); zhInput.type = 'text'; }
            zhInput.value = currentZH;
            zhInput.dataset.fieldKey = field.key;
            zhInput.dataset.lang = 'zh';
            zhInput.placeholder = defZH;
            zhWrap.appendChild(zhInput);
            row.appendChild(zhWrap);

            // ES
            var esWrap = document.createElement('div');
            var esLabel = document.createElement('label');
            esLabel.textContent = '🇪🇸 Español';
            esWrap.appendChild(esLabel);
            var esInput;
            if (isTextarea) { esInput = document.createElement('textarea'); esInput.rows = 2; }
            else { esInput = document.createElement('input'); esInput.type = 'text'; }
            esInput.value = currentES;
            esInput.dataset.fieldKey = field.key;
            esInput.dataset.lang = 'es';
            esInput.placeholder = defES;
            esWrap.appendChild(esInput);
            row.appendChild(esWrap);

            group.appendChild(row);
            editPanelBody.appendChild(group);
        });

        editPanelBody.dataset.moduleId = moduleId;
        openModal(editPanelModal);
    }

    function updateImagePreview(previewEl, url) {
        if (url && url.trim()) {
            previewEl.style.backgroundImage = 'url(' + url.trim() + ')';
            previewEl.classList.add('has-image');
            previewEl.textContent = '';
        } else {
            previewEl.style.backgroundImage = '';
            previewEl.classList.remove('has-image');
            previewEl.textContent = '图片预览';
        }
    }

    function collectEditData() {
        var moduleId = editPanelBody.dataset.moduleId;
        if (!moduleId) return null;

        var data = {};

        // Collect text fields
        var inputs = editPanelBody.querySelectorAll('input[data-field-key], textarea[data-field-key]');
        inputs.forEach(function (input) {
            var key = input.dataset.fieldKey;
            var lang = input.dataset.lang;
            if (!data[key]) data[key] = {};
            data[key][lang] = input.value;
        });

        // Collect image field
        var imgInput = editPanelBody.querySelector('input[data-image-key]');
        if (imgInput && imgInput.dataset.imageKey) {
            data[imgInput.dataset.imageKey] = imgInput.value.trim();
        }

        return { moduleId: moduleId, data: data };
    }

    function handleSave() {
        var result = collectEditData();
        if (!result) return;

        var success = saveModuleEdits(result.moduleId, result.data);
        if (success) {
            applyEditsToI18n(result.moduleId, result.data);
            refreshPageText();
            applyModuleImage(result.moduleId, result.data); // Apply image to section
            closeModal(editPanelModal);
            showToast('✅ 保存成功！ / ¡Guardado!', 'success');
        } else {
            showToast('❌ 保存失败 / Error al guardar', 'error');
        }
    }

    function handleReset() {
        var moduleId = editPanelBody.dataset.moduleId;
        if (!moduleId) return;
        if (!confirm('确定恢复默认？/ ¿Restaurar?')) return;

        resetModuleEdits(moduleId);
        // Reset fields in panel
        var defaultZH = (typeof i18n !== 'undefined' && i18n.zh) ? i18n.zh : {};
        var defaultES = (typeof i18n !== 'undefined' && i18n.es) ? i18n.es : {};
        var inputs = editPanelBody.querySelectorAll('input[data-field-key], textarea[data-field-key]');
        inputs.forEach(function (input) {
            var key = input.dataset.fieldKey;
            var lang = input.dataset.lang;
            var def = lang === 'zh' ? getNestedValue(defaultZH, key) : getNestedValue(defaultES, key);
            input.value = def || '';
        });
        // Reset image
        var imgInput = editPanelBody.querySelector('input[data-image-key]');
        if (imgInput) imgInput.value = '';
        var preview = editPanelBody.querySelector('.edit-image-preview');
        if (preview) { preview.style.backgroundImage = ''; preview.classList.remove('has-image'); preview.textContent = '图片预览'; }

        clearAppliedEdits(moduleId);
        removeModuleImage(moduleId);
        refreshPageText();
        showToast('🔄 已恢复默认 / Restaurado', 'success');
    }

    // ============================================================
    // MODULE IMAGE — Apply saved image to section background
    // ============================================================
    function applyModuleImage(moduleId, data) {
        var moduleConfig = MODULE_FIELDS[moduleId];
        if (!moduleConfig || !moduleConfig.imageKey) return;
        var imgUrl = data[moduleConfig.imageKey];
        var section = document.querySelector('[data-module="' + moduleId + '"]');
        if (!section) return;

        if (imgUrl) {
            section.style.backgroundImage = 'url(' + imgUrl + ')';
            section.style.backgroundSize = 'cover';
            section.style.backgroundPosition = 'center';
            section.style.backgroundAttachment = 'fixed';
            section.style.position = 'relative';
            // Darken overlay to keep text readable
            var overlay = section.querySelector('.section-bg-overlay');
            if (!overlay) {
                overlay = document.createElement('div');
                overlay.className = 'section-bg-overlay';
                overlay.style.cssText = 'position:absolute;inset:0;background:rgba(255,250,240,0.65);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);z-index:0;pointer-events:none;';
                section.insertBefore(overlay, section.firstChild);
            }
            section.classList.add('has-module-image');
        } else {
            removeModuleImage(moduleId);
        }
    }

    function removeModuleImage(moduleId) {
        var section = document.querySelector('[data-module="' + moduleId + '"]');
        if (!section) return;
        section.style.backgroundImage = '';
        section.style.backgroundSize = '';
        section.style.backgroundPosition = '';
        section.style.backgroundAttachment = '';
        var overlay = section.querySelector('.section-bg-overlay');
        if (overlay) overlay.remove();
        section.classList.remove('has-module-image');
    }

    // ============================================================
    // APPLY EDITS TO LIVE PAGE
    // ============================================================
    var appliedEdits = {};

    function applyEditsToI18n(moduleId, data) {
        if (!appliedEdits[moduleId]) appliedEdits[moduleId] = {};
        Object.keys(data).forEach(function (key) {
            if (typeof data[key] === 'object' && (data[key].zh || data[key].es)) {
                if (!appliedEdits[moduleId][key]) appliedEdits[moduleId][key] = {};
                if (data[key].zh) appliedEdits[moduleId][key].zh = data[key].zh;
                if (data[key].es) appliedEdits[moduleId][key].es = data[key].es;
            }
        });
    }

    function clearAppliedEdits(moduleId) {
        delete appliedEdits[moduleId];
    }

    function getEditedText(key, lang) {
        var modules = Object.keys(appliedEdits);
        for (var i = 0; i < modules.length; i++) {
            var mod = appliedEdits[modules[i]];
            if (mod[key] && mod[key][lang]) return mod[key][lang];
        }
        return null;
    }

    function refreshPageText() {
        var currentLang = 'zh';
        var activeLangOpt = document.querySelector('.lang-option.active');
        if (activeLangOpt) currentLang = activeLangOpt.dataset.lang || 'zh';

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var key = el.dataset.i18n;
            var edited = getEditedText(key, currentLang);
            if (edited) {
                if (edited.includes('<span>') || edited.includes('<br>')) el.innerHTML = edited;
                else el.textContent = edited;
                return;
            }
            if (typeof i18n !== 'undefined' && i18n[currentLang]) {
                var keys = key.split('.');
                var value = i18n[currentLang];
                for (var k = 0; k < keys.length; k++) {
                    if (value && typeof value === 'object') value = value[keys[k]];
                    else { value = undefined; break; }
                }
                if (value !== undefined && typeof value === 'string') {
                    if (value.includes('<span>') || value.includes('<br>')) el.innerHTML = value;
                    else el.textContent = value;
                }
            }
        });
    }

    // ============================================================
    // LOAD SAVED EDITS ON PAGE LOAD
    // ============================================================
    function loadAllSavedEdits() {
        var moduleIds = Object.keys(MODULE_FIELDS);
        moduleIds.forEach(function (moduleId) {
            var edits = loadModuleEdits(moduleId);
            if (edits && Object.keys(edits).length > 0) {
                applyEditsToI18n(moduleId, edits);
                applyModuleImage(moduleId, edits);
            }
        });
        if (Object.keys(appliedEdits).length > 0) {
            setTimeout(refreshPageText, 200);
        }
    }

    // ============================================================
    // EVENT LISTENERS
    // ============================================================

    // FAB click
    fab.addEventListener('click', function () {
        if (currentMember) {
            if (confirm('当前已登录: ' + currentMember + '\n\n确定 → 退出登录 | 取消 → 切换模块\nAceptar → Salir | Cancelar → Cambiar')) {
                handleLogout();
            } else {
                openModal(passwordModal);
            }
        } else {
            openModal(passwordModal);
        }
    });

    // Close buttons
    passwordModalClose.addEventListener('click', function () { closeModal(passwordModal); });
    editPanelClose.addEventListener('click', function () { closeModal(editPanelModal); });
    passwordModal.addEventListener('click', function (e) { if (e.target === passwordModal) closeModal(passwordModal); });
    editPanelModal.addEventListener('click', function (e) { if (e.target === editPanelModal) closeModal(editPanelModal); });

    // Module select cards — direct login
    if (moduleSelectCards) {
        moduleSelectCards.addEventListener('click', function (e) {
            var card = e.target.closest('.module-select-card');
            if (!card) return;
            var moduleId = card.dataset.module;
            if (moduleId) handleLogin(moduleId);
        });
    }

    // Save / Reset
    editPanelSave.addEventListener('click', handleSave);
    editPanelReset.addEventListener('click', handleReset);

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeAllModals();
        if (e.ctrlKey && e.key === 'e') { e.preventDefault(); fab.click(); }
    });

    // ============================================================
    // INIT
    // ============================================================
    loadAllSavedEdits();

    window.refreshEditedPageText = refreshPageText;
    window.getEditedText = getEditedText;

    console.log('✏️ 组员编辑系统v2就绪 | Sin contraseña | Con soporte de fotos');
})();

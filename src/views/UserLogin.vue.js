import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/store/user';
import CryptoJS from 'crypto-js';
// 固定密钥（生产环境建议后端接口动态返回，避免硬编码）
const AES_KEY = CryptoJS.enc.Utf8.parse('438704315@qq.com');
const router = useRouter();
const userStore = useUserStore();
const form = reactive({
    username: '',
    password: ''
});
const rules = {
    username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
    password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
};
const showPtoto = ref(false);
/**
 * AES加密（ECB模式，适配后端解密）
 * @param {string} password 明文密码
 * @returns {string} 加密后的Base64字符串
 */
const encryptPassword = (password) => {
    // 加密：明文 → AES-ECB → Base64字符串
    const encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(password), AES_KEY, { mode: CryptoJS.mode.ECB, padding: CryptoJS.pad.Pkcs7 });
    return encrypted.toString(); // 直接返回Base64加密串
};
const formRef = ref();
const handleLogin = () => {
    formRef.value.validate(async (valid) => {
        if (!valid)
            return;
        // await loginApi(form);
        // 使用 userStore.login() 方法处理登录
        form.password = encryptPassword(form.password);
        await userStore.login(form); // ✅ 调用 login 方法
        ElMessage.success('登录成功');
        await router.push('/');
    });
};
const __VLS_ctx = {
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "login-container" },
});
/** @type {__VLS_StyleScopedClasses['login-container']} */ ;
const __VLS_0 = {}.ElSplitter;
/** @type {[typeof ___VLS_components.ElSplitter, typeof ___VLS_components.elSplitter, typeof ___VLS_components.ElSplitter, typeof ___VLS_components.elSplitter, ]} */ ;
// @ts-ignore
ElSplitter;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({}));
const __VLS_2 = __VLS_1({}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const { default: __VLS_5 } = __VLS_3.slots;
const __VLS_6 = {}.ElSplitterPanel;
/** @type {[typeof ___VLS_components.ElSplitterPanel, typeof ___VLS_components.elSplitterPanel, typeof ___VLS_components.ElSplitterPanel, typeof ___VLS_components.elSplitterPanel, ]} */ ;
// @ts-ignore
ElSplitterPanel;
// @ts-ignore
const __VLS_7 = __VLS_asFunctionalComponent(__VLS_6, new __VLS_6({
    size: "60%",
}));
const __VLS_8 = __VLS_7({
    size: "60%",
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
const { default: __VLS_11 } = __VLS_9.slots;
const __VLS_12 = {}.ElSwitch;
/** @type {[typeof ___VLS_components.ElSwitch, typeof ___VLS_components.elSwitch, ]} */ ;
// @ts-ignore
ElSwitch;
// @ts-ignore
const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
    modelValue: (__VLS_ctx.showPtoto),
    ...{ class: "ml-2" },
    width: "120",
    inlinePrompt: true,
    activeText: "显示图集",
    inactiveText: "不显示图集",
    ...{ style: {} },
}));
const __VLS_14 = __VLS_13({
    modelValue: (__VLS_ctx.showPtoto),
    ...{ class: "ml-2" },
    width: "120",
    inlinePrompt: true,
    activeText: "显示图集",
    inactiveText: "不显示图集",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
/** @type {__VLS_StyleScopedClasses['ml-2']} */ ;
// @ts-ignore
[showPtoto,];
const __VLS_18 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_19 = __VLS_asFunctionalComponent(__VLS_18, new __VLS_18({
    ...{ class: "photo-card" },
}));
const __VLS_20 = __VLS_19({
    ...{ class: "photo-card" },
}, ...__VLS_functionalComponentArgsRest(__VLS_19));
/** @type {__VLS_StyleScopedClasses['photo-card']} */ ;
const { default: __VLS_23 } = __VLS_21.slots;
const __VLS_24 = {}.ElCarousel;
/** @type {[typeof ___VLS_components.ElCarousel, typeof ___VLS_components.elCarousel, typeof ___VLS_components.ElCarousel, typeof ___VLS_components.elCarousel, ]} */ ;
// @ts-ignore
ElCarousel;
// @ts-ignore
const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
    interval: (4000),
    type: "card",
    height: "650px",
}));
const __VLS_26 = __VLS_25({
    interval: (4000),
    type: "card",
    height: "650px",
}, ...__VLS_functionalComponentArgsRest(__VLS_25));
__VLS_asFunctionalDirective(___VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.showPtoto) }, null, null);
const { default: __VLS_29 } = __VLS_27.slots;
const __VLS_30 = {}.ElCarouselItem;
/** @type {[typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, ]} */ ;
// @ts-ignore
ElCarouselItem;
// @ts-ignore
const __VLS_31 = __VLS_asFunctionalComponent(__VLS_30, new __VLS_30({}));
const __VLS_32 = __VLS_31({}, ...__VLS_functionalComponentArgsRest(__VLS_31));
const { default: __VLS_35 } = __VLS_33.slots;
const __VLS_36 = {}.ElImage;
/** @type {[typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, ]} */ ;
// @ts-ignore
ElImage;
// @ts-ignore
const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
    src: "/img/login-carousel/1.png",
    alt: "",
}));
const __VLS_38 = __VLS_37({
    src: "/img/login-carousel/1.png",
    alt: "",
}, ...__VLS_functionalComponentArgsRest(__VLS_37));
// @ts-ignore
[showPtoto,];
// @ts-ignore
[];
var __VLS_33;
const __VLS_42 = {}.ElCarouselItem;
/** @type {[typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, ]} */ ;
// @ts-ignore
ElCarouselItem;
// @ts-ignore
const __VLS_43 = __VLS_asFunctionalComponent(__VLS_42, new __VLS_42({}));
const __VLS_44 = __VLS_43({}, ...__VLS_functionalComponentArgsRest(__VLS_43));
const { default: __VLS_47 } = __VLS_45.slots;
const __VLS_48 = {}.ElImage;
/** @type {[typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, ]} */ ;
// @ts-ignore
ElImage;
// @ts-ignore
const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
    src: "/img/login-carousel/2.jpg",
    alt: "",
}));
const __VLS_50 = __VLS_49({
    src: "/img/login-carousel/2.jpg",
    alt: "",
}, ...__VLS_functionalComponentArgsRest(__VLS_49));
// @ts-ignore
[];
// @ts-ignore
[];
var __VLS_45;
const __VLS_54 = {}.ElCarouselItem;
/** @type {[typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, ]} */ ;
// @ts-ignore
ElCarouselItem;
// @ts-ignore
const __VLS_55 = __VLS_asFunctionalComponent(__VLS_54, new __VLS_54({}));
const __VLS_56 = __VLS_55({}, ...__VLS_functionalComponentArgsRest(__VLS_55));
const { default: __VLS_59 } = __VLS_57.slots;
const __VLS_60 = {}.ElImage;
/** @type {[typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, ]} */ ;
// @ts-ignore
ElImage;
// @ts-ignore
const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
    src: "/img/login-carousel/3.jpg",
    alt: "",
}));
const __VLS_62 = __VLS_61({
    src: "/img/login-carousel/3.jpg",
    alt: "",
}, ...__VLS_functionalComponentArgsRest(__VLS_61));
// @ts-ignore
[];
// @ts-ignore
[];
var __VLS_57;
const __VLS_66 = {}.ElCarouselItem;
/** @type {[typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, ]} */ ;
// @ts-ignore
ElCarouselItem;
// @ts-ignore
const __VLS_67 = __VLS_asFunctionalComponent(__VLS_66, new __VLS_66({}));
const __VLS_68 = __VLS_67({}, ...__VLS_functionalComponentArgsRest(__VLS_67));
const { default: __VLS_71 } = __VLS_69.slots;
const __VLS_72 = {}.ElImage;
/** @type {[typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, ]} */ ;
// @ts-ignore
ElImage;
// @ts-ignore
const __VLS_73 = __VLS_asFunctionalComponent(__VLS_72, new __VLS_72({
    src: "/img/login-carousel/4.jpg",
    alt: "",
}));
const __VLS_74 = __VLS_73({
    src: "/img/login-carousel/4.jpg",
    alt: "",
}, ...__VLS_functionalComponentArgsRest(__VLS_73));
// @ts-ignore
[];
// @ts-ignore
[];
var __VLS_69;
const __VLS_78 = {}.ElCarouselItem;
/** @type {[typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, ]} */ ;
// @ts-ignore
ElCarouselItem;
// @ts-ignore
const __VLS_79 = __VLS_asFunctionalComponent(__VLS_78, new __VLS_78({}));
const __VLS_80 = __VLS_79({}, ...__VLS_functionalComponentArgsRest(__VLS_79));
const { default: __VLS_83 } = __VLS_81.slots;
const __VLS_84 = {}.ElImage;
/** @type {[typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, ]} */ ;
// @ts-ignore
ElImage;
// @ts-ignore
const __VLS_85 = __VLS_asFunctionalComponent(__VLS_84, new __VLS_84({
    src: "/img/login-carousel/5.jpeg",
    alt: "",
}));
const __VLS_86 = __VLS_85({
    src: "/img/login-carousel/5.jpeg",
    alt: "",
}, ...__VLS_functionalComponentArgsRest(__VLS_85));
// @ts-ignore
[];
// @ts-ignore
[];
var __VLS_81;
const __VLS_90 = {}.ElCarouselItem;
/** @type {[typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, ]} */ ;
// @ts-ignore
ElCarouselItem;
// @ts-ignore
const __VLS_91 = __VLS_asFunctionalComponent(__VLS_90, new __VLS_90({}));
const __VLS_92 = __VLS_91({}, ...__VLS_functionalComponentArgsRest(__VLS_91));
const { default: __VLS_95 } = __VLS_93.slots;
const __VLS_96 = {}.ElImage;
/** @type {[typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, ]} */ ;
// @ts-ignore
ElImage;
// @ts-ignore
const __VLS_97 = __VLS_asFunctionalComponent(__VLS_96, new __VLS_96({
    src: "/img/login-carousel/6.jpg",
    alt: "",
}));
const __VLS_98 = __VLS_97({
    src: "/img/login-carousel/6.jpg",
    alt: "",
}, ...__VLS_functionalComponentArgsRest(__VLS_97));
// @ts-ignore
[];
// @ts-ignore
[];
var __VLS_93;
const __VLS_102 = {}.ElCarouselItem;
/** @type {[typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, ]} */ ;
// @ts-ignore
ElCarouselItem;
// @ts-ignore
const __VLS_103 = __VLS_asFunctionalComponent(__VLS_102, new __VLS_102({}));
const __VLS_104 = __VLS_103({}, ...__VLS_functionalComponentArgsRest(__VLS_103));
const { default: __VLS_107 } = __VLS_105.slots;
const __VLS_108 = {}.ElImage;
/** @type {[typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, ]} */ ;
// @ts-ignore
ElImage;
// @ts-ignore
const __VLS_109 = __VLS_asFunctionalComponent(__VLS_108, new __VLS_108({
    src: "/img/login-carousel/7.png",
    alt: "",
}));
const __VLS_110 = __VLS_109({
    src: "/img/login-carousel/7.png",
    alt: "",
}, ...__VLS_functionalComponentArgsRest(__VLS_109));
// @ts-ignore
[];
// @ts-ignore
[];
var __VLS_105;
const __VLS_114 = {}.ElCarouselItem;
/** @type {[typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, ]} */ ;
// @ts-ignore
ElCarouselItem;
// @ts-ignore
const __VLS_115 = __VLS_asFunctionalComponent(__VLS_114, new __VLS_114({}));
const __VLS_116 = __VLS_115({}, ...__VLS_functionalComponentArgsRest(__VLS_115));
const { default: __VLS_119 } = __VLS_117.slots;
const __VLS_120 = {}.ElImage;
/** @type {[typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, ]} */ ;
// @ts-ignore
ElImage;
// @ts-ignore
const __VLS_121 = __VLS_asFunctionalComponent(__VLS_120, new __VLS_120({
    src: "/img/login-carousel/8.jpeg",
    alt: "",
}));
const __VLS_122 = __VLS_121({
    src: "/img/login-carousel/8.jpeg",
    alt: "",
}, ...__VLS_functionalComponentArgsRest(__VLS_121));
// @ts-ignore
[];
// @ts-ignore
[];
var __VLS_117;
const __VLS_126 = {}.ElCarouselItem;
/** @type {[typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, ]} */ ;
// @ts-ignore
ElCarouselItem;
// @ts-ignore
const __VLS_127 = __VLS_asFunctionalComponent(__VLS_126, new __VLS_126({}));
const __VLS_128 = __VLS_127({}, ...__VLS_functionalComponentArgsRest(__VLS_127));
const { default: __VLS_131 } = __VLS_129.slots;
const __VLS_132 = {}.ElImage;
/** @type {[typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, ]} */ ;
// @ts-ignore
ElImage;
// @ts-ignore
const __VLS_133 = __VLS_asFunctionalComponent(__VLS_132, new __VLS_132({
    src: "/img/login-carousel/9.jpeg",
    alt: "",
}));
const __VLS_134 = __VLS_133({
    src: "/img/login-carousel/9.jpeg",
    alt: "",
}, ...__VLS_functionalComponentArgsRest(__VLS_133));
// @ts-ignore
[];
// @ts-ignore
[];
var __VLS_129;
const __VLS_138 = {}.ElCarouselItem;
/** @type {[typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, typeof ___VLS_components.ElCarouselItem, typeof ___VLS_components.elCarouselItem, ]} */ ;
// @ts-ignore
ElCarouselItem;
// @ts-ignore
const __VLS_139 = __VLS_asFunctionalComponent(__VLS_138, new __VLS_138({}));
const __VLS_140 = __VLS_139({}, ...__VLS_functionalComponentArgsRest(__VLS_139));
const { default: __VLS_143 } = __VLS_141.slots;
const __VLS_144 = {}.ElImage;
/** @type {[typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, ]} */ ;
// @ts-ignore
ElImage;
// @ts-ignore
const __VLS_145 = __VLS_asFunctionalComponent(__VLS_144, new __VLS_144({
    src: "/img/login-carousel/10.jpg",
    alt: "",
}));
const __VLS_146 = __VLS_145({
    src: "/img/login-carousel/10.jpg",
    alt: "",
}, ...__VLS_functionalComponentArgsRest(__VLS_145));
// @ts-ignore
[];
// @ts-ignore
[];
var __VLS_141;
// @ts-ignore
[];
var __VLS_27;
// @ts-ignore
[];
var __VLS_21;
// @ts-ignore
[];
var __VLS_9;
const __VLS_150 = {}.ElSplitterPanel;
/** @type {[typeof ___VLS_components.ElSplitterPanel, typeof ___VLS_components.elSplitterPanel, typeof ___VLS_components.ElSplitterPanel, typeof ___VLS_components.elSplitterPanel, ]} */ ;
// @ts-ignore
ElSplitterPanel;
// @ts-ignore
const __VLS_151 = __VLS_asFunctionalComponent(__VLS_150, new __VLS_150({
    min: (400),
}));
const __VLS_152 = __VLS_151({
    min: (400),
}, ...__VLS_functionalComponentArgsRest(__VLS_151));
const { default: __VLS_155 } = __VLS_153.slots;
const __VLS_156 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_157 = __VLS_asFunctionalComponent(__VLS_156, new __VLS_156({
    ...{ class: "login-card" },
}));
const __VLS_158 = __VLS_157({
    ...{ class: "login-card" },
}, ...__VLS_functionalComponentArgsRest(__VLS_157));
/** @type {__VLS_StyleScopedClasses['login-card']} */ ;
const { default: __VLS_161 } = __VLS_159.slots;
__VLS_asFunctionalElement(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({});
const __VLS_162 = {}.ElForm;
/** @type {[typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, typeof ___VLS_components.ElForm, typeof ___VLS_components.elForm, ]} */ ;
// @ts-ignore
ElForm;
// @ts-ignore
const __VLS_163 = __VLS_asFunctionalComponent(__VLS_162, new __VLS_162({
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
    ref: "formRef",
}));
const __VLS_164 = __VLS_163({
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
    ref: "formRef",
}, ...__VLS_functionalComponentArgsRest(__VLS_163));
var __VLS_167 = {};
const { default: __VLS_169 } = __VLS_165.slots;
const __VLS_170 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_171 = __VLS_asFunctionalComponent(__VLS_170, new __VLS_170({
    prop: "username",
}));
const __VLS_172 = __VLS_171({
    prop: "username",
}, ...__VLS_functionalComponentArgsRest(__VLS_171));
const { default: __VLS_175 } = __VLS_173.slots;
const __VLS_176 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_177 = __VLS_asFunctionalComponent(__VLS_176, new __VLS_176({
    modelValue: (__VLS_ctx.form.username),
    placeholder: "用户名",
}));
const __VLS_178 = __VLS_177({
    modelValue: (__VLS_ctx.form.username),
    placeholder: "用户名",
}, ...__VLS_functionalComponentArgsRest(__VLS_177));
// @ts-ignore
[form, form, rules,];
// @ts-ignore
[];
var __VLS_173;
const __VLS_182 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_183 = __VLS_asFunctionalComponent(__VLS_182, new __VLS_182({
    prop: "password",
}));
const __VLS_184 = __VLS_183({
    prop: "password",
}, ...__VLS_functionalComponentArgsRest(__VLS_183));
const { default: __VLS_187 } = __VLS_185.slots;
const __VLS_188 = {}.ElInput;
/** @type {[typeof ___VLS_components.ElInput, typeof ___VLS_components.elInput, ]} */ ;
// @ts-ignore
ElInput;
// @ts-ignore
const __VLS_189 = __VLS_asFunctionalComponent(__VLS_188, new __VLS_188({
    modelValue: (__VLS_ctx.form.password),
    type: "password",
    placeholder: "密码",
}));
const __VLS_190 = __VLS_189({
    modelValue: (__VLS_ctx.form.password),
    type: "password",
    placeholder: "密码",
}, ...__VLS_functionalComponentArgsRest(__VLS_189));
// @ts-ignore
[form,];
// @ts-ignore
[];
var __VLS_185;
const __VLS_194 = {}.ElFormItem;
/** @type {[typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, typeof ___VLS_components.ElFormItem, typeof ___VLS_components.elFormItem, ]} */ ;
// @ts-ignore
ElFormItem;
// @ts-ignore
const __VLS_195 = __VLS_asFunctionalComponent(__VLS_194, new __VLS_194({}));
const __VLS_196 = __VLS_195({}, ...__VLS_functionalComponentArgsRest(__VLS_195));
const { default: __VLS_199 } = __VLS_197.slots;
const __VLS_200 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_201 = __VLS_asFunctionalComponent(__VLS_200, new __VLS_200({
    ...{ 'onClick': {} },
    type: "primary",
    ...{ class: "login-btn" },
}));
const __VLS_202 = __VLS_201({
    ...{ 'onClick': {} },
    type: "primary",
    ...{ class: "login-btn" },
}, ...__VLS_functionalComponentArgsRest(__VLS_201));
let __VLS_205;
const __VLS_206 = ({ click: {} },
    { onClick: (__VLS_ctx.handleLogin) });
/** @type {__VLS_StyleScopedClasses['login-btn']} */ ;
const { default: __VLS_207 } = __VLS_203.slots;
// @ts-ignore
[handleLogin,];
var __VLS_203;
var __VLS_204;
// @ts-ignore
[];
var __VLS_197;
// @ts-ignore
[];
var __VLS_165;
// @ts-ignore
[];
var __VLS_159;
// @ts-ignore
[];
var __VLS_153;
// @ts-ignore
[];
var __VLS_3;
// @ts-ignore
var __VLS_168 = __VLS_167;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};

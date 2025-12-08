import { computed, ref } from "vue";
import uniTheme from "@/theme.json";
import { router } from "../router";
import { ctx } from "../ctx";
import { isNull } from "../utils";

// 主题类型定义，仅支持 light 和 dark
type Theme = "light" | "dark";

// H5 / MP 本地存储 key
const THEME_MODE_KEY = "APP_THEME_MODE"; // "light" | "dark"
const THEME_AUTO_KEY = "APP_THEME_IS_AUTO"; // "1" | "0"

// 是否为自动主题模式（跟随系统）
export const isAuto = ref(true);

/**
 * 获取页面样式
 * @param key 样式 key
 * @returns 样式值
 */
export function getStyle(key: string): string | null {
	// 页面配置
	const style = router.route()?.style;

	// 页面配置 key 映射
	const names = {
		bgColor: "backgroundColor",
		bgContentColor: "backgroundColorContent",
		navBgColor: "navigationBarBackgroundColor",
		navTextStyle: "navigationBarTextStyle"
	};

	// 如果页面配置存在，则使用页面配置
	if (style != null) {
		if (names[key] != null) {
			const val = style[names[key]!] as string | null;

			if (val != null) {
				return val;
			}
		}
	}

	return null;
}

/**
 * 获取颜色
 * @param name 颜色名称
 * @returns 颜色值
 */
export const getColor = (name: string) => {
	if (isNull(ctx.color)) {
		return "";
	}

	return ctx.color[name] as string;
};

/**
 * 获取 uniapp 主题配置
 */
export function getConfig(key: string): string {
	// 主题配置
	const themeVal = ((isDark.value ? uniTheme.dark : uniTheme.light) as UTSJSONObject)[key] as
		| string
		| null;

	// 页面样式
	const styleVal = getStyle(key);

	return styleVal ?? themeVal ?? "";
}

/**
 * 获取当前主题
 * APP 下优先获取 appTheme，若为 auto 则跟随系统 osTheme
 * H5/小程序下优先从本地存储恢复，其次 hostTheme，最后默认为 light
 */
const getTheme = () => {
	let value: string | null = null;

	// #ifdef APP
	const appInfo = uni.getAppBaseInfo();
	// @ts-ignore
	const appTheme = appInfo.appTheme as string;
	const osTheme = uni.getSystemInfoSync().osTheme!;

	// 如果 appTheme 为 auto，则跟随系统主题，否则使用 appTheme
	value = appTheme == "auto" ? osTheme : appTheme;
	isAuto.value = appTheme == "auto";
	// #endif

	// #ifdef H5 || MP
	// 1. 读取「是否自动」配置
	const storedIsAuto = uni.getStorageSync(THEME_AUTO_KEY) as string | null;
	const storedMode = uni.getStorageSync(THEME_MODE_KEY) as Theme | "";

	const hostTheme = uni.getAppBaseInfo().hostTheme as Theme | undefined;

	if (storedIsAuto === "1") {
		// 跟随系统 / 宿主
		isAuto.value = true;

		// 有 hostTheme 优先用 hostTheme，否则 fall back 到存储的模式，否则 light
		if (hostTheme === "light" || hostTheme === "dark") {
			value = hostTheme;
		} else if (storedMode === "light" || storedMode === "dark") {
			value = storedMode;
		} else {
			value = "light";
		}
	} else {
		// 非自动模式
		isAuto.value = false;

		if (storedMode === "light" || storedMode === "dark") {
			// 用用户上次选择的
			value = storedMode;
		} else if (hostTheme === "light" || hostTheme === "dark") {
			// 没有存储时，再用宿主主题
			value = hostTheme;
		} else {
			// 最后兜底
			value = "light";
		}
	}
	// #endif

	return value as Theme;
};

// 当前主题响应式变量
export const theme = ref<Theme>(getTheme());

/**
 * 是否为暗色模式
 */
export const isDark = computed(() => {
	return theme.value == "dark";
});

/**
 * 切换自动主题模式
 */
export const setIsAuto = () => {
	// #ifdef APP
	isAuto.value = !isAuto.value;

	if (isAuto.value) {
		// 设置为自动主题，跟随系统
		uni.setAppTheme({
			theme: "auto"
		});
	} else {
		// 关闭自动，使用当前 theme
		setTheme(theme.value);
	}
	// #endif

	// #ifndef APP
	isAuto.value = !isAuto.value;

	if (isAuto.value) {
		// 进入自动模式：跟随 hostTheme（或系统）
		uni.setStorageSync(THEME_AUTO_KEY, "1");

		const hostTheme = uni.getAppBaseInfo().hostTheme as Theme | undefined;
		const next: Theme = hostTheme === "dark" ? "dark" : "light";

		theme.value = next;
		uni.setStorageSync(THEME_MODE_KEY, next);

		// H5 手动更新 UI
		// #ifdef H5
		setH5();
		// #endif
	} else {
		// 退出自动模式，只是标记 auto = false，不主动改当前主题
		uni.setStorageSync(THEME_AUTO_KEY, "0");
	}
	// #endif
};

/**
 * 设置主题
 * @param value 主题值（"light" | "dark"）
 */
export const setTheme = (value: Theme) => {
	// 如果当前主题与目标主题一致，则不做处理
	if (theme.value == value) return;

	// 关闭自动主题（所有端统一）
	isAuto.value = false;

	// #ifdef APP
	uni.setAppTheme({
		theme: value,
		success: () => {
			// 设置成功后更新 theme
			theme.value = value;
		}
	});
	// #endif

	// #ifndef APP
	theme.value = value;
	// 手动持久化，保持和 APP 一致的效果
	uni.setStorageSync(THEME_MODE_KEY, value);
	uni.setStorageSync(THEME_AUTO_KEY, "0");
	// #endif

	// #ifdef H5
	setH5();

	// #endif
};

// 设置 H5 下的主题色
export const setH5 = () => {
	const bgContentColor = getConfig("bgContentColor");
	const tabBgColor = getConfig("tabBgColor");
	const navBgColor = getConfig("navBgColor");
	const navTextStyle = getConfig("navTextStyle");

	document.body.style.setProperty("--background-color-content", bgContentColor);

	const tabbar = document.querySelector(".uni-tabbar");
	if (tabbar) {
		(tabbar as HTMLElement).style.backgroundColor = tabBgColor;
	}

	const pageHead = document.querySelector(".uni-page-head");
	if (pageHead) {
		(pageHead as HTMLElement).style.backgroundColor = navBgColor;
		(pageHead as HTMLElement).style.color = navTextStyle;
	}

	const pageHeadBtnPath = document.querySelector(".uni-page-head-btn path");
	if (pageHeadBtnPath) {
		(pageHeadBtnPath as HTMLElement).style.fill = navTextStyle;
	}

	window.parent.postMessage(
		{
			type: "theme-change",
			isDark: isDark.value
		},
		"*"
	);
};

/**
 * 切换主题
 */
export const toggleTheme = () => {
	if (isDark.value) {
		setTheme("light");
	} else {
		setTheme("dark");
	}
};

/**
 * 初始化主题监听
 * APP 下监听系统主题和 App 主题变化
 * H5/小程序下监听 hostTheme 变化
 */
export const initTheme = () => {
	// #ifdef APP-ANDROID || APP-IOS
	uni.onOsThemeChange((res) => {
		if (isAuto.value) {
			setTimeout(() => {
				uni.setAppTheme({
					theme: res.osTheme,
					success: () => {
						theme.value = res.osTheme;
					}
				});
			}, 100);
		}
	});

	// 监听 App 主题变化
	uni.onAppThemeChange((res) => {
		theme.value = res.appTheme;
	});
	// #endif

	// #ifdef MP
	// 仅在自动模式下跟随宿主主题，避免打断手动模式
	uni.onHostThemeChange((res) => {
		if (isAuto.value) {
			const next: Theme = res.hostTheme === "dark" ? "dark" : "light";
			theme.value = next;
			uni.setStorageSync(THEME_MODE_KEY, next);
		}
	});
	// #endif

	// #ifdef H5
	// 监听父窗口发送的主题变化消息，仅在自动模式下生效
	window.addEventListener("message", (e) => {
		if (e.data?.type === "theme-change" && isAuto.value) {
			const next: Theme = e.data.isDark ? "dark" : "light";
			theme.value = next;
			uni.setStorageSync(THEME_MODE_KEY, next);
			setH5();
		}
	});

	// 首次进入时，同步一次 H5 UI 样式
	setH5();
	// #endif
};

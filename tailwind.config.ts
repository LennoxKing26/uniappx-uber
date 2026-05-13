import type { Config } from "tailwindcss";
import { join } from "node:path";

type primaryColor =
	| "aurora"
	| "obsidian"
	| "cosmic"
	| "emerald-pro"
	| "forest-deep"
	| "neon-lime"
	| "bamboo";

type surfaceColor = "slate" | "gray" | "zinc" | "neutral" | "stone" | "soho" | "viva" | "ocean";

type ThemeMode = "light" | "dark";

type PrimaryScale = Record<
	"50" | "100" | "200" | "300" | "400" | "500" | "600" | "700" | "800" | "900" | "950",
	string
>;

interface PrimaryThemePalette {
	name: primaryColor;
	palette: Record<
		ThemeMode,
		{
			primary: PrimaryScale;
			text: string; // 主要文字色（在该模式下）
			textSecondary: string; // 次要文字色（在该模式下）
		}
	>;
}

/**
 * 主题主色调色板 —— 已按 uni-app x 背景（#f8f8f8 / #191919）校对对比度
 */
export const PRIMARY_COLOR_PALETTES: PrimaryThemePalette[] = [
	{
		name: "aurora", // 极光毒绿
		palette: {
			light: {
				primary: {
					50: "#f0fff4",
					100: "#dffff1",
					200: "#c0ffe3",
					300: "#80ffc6",
					400: "#40ffaa",
					500: "#00ff88",
					600: "#00db7a",
					700: "#00b76b",
					800: "#00935d",
					900: "#006f4e",
					950: "#004c3a"
				},
				text: "#111827", // 亮色：主要文字
				textSecondary: "#6B7280" // 亮色：次要文字
			},
			dark: {
				primary: {
					50: "#f0fff4",
					100: "#dffff1",
					200: "#c0ffe3",
					300: "#80ffc6",
					400: "#40ffaa",
					500: "#00ff88",
					600: "#00db7a",
					700: "#00b76b",
					800: "#00935d",
					900: "#006f4e",
					950: "#004c3a"
				},
				text: "#F1F5F9", // 暗色：主要文字
				textSecondary: "#9CA3AF" // 暗色：次要文字
			}
		}
	},
	{
		name: "obsidian", // 黑曜石蓝紫
		palette: {
			light: {
				primary: {
					50: "#f4f4ff",
					100: "#e8e8ff",
					200: "#d0d0ff",
					300: "#a8a8ff",
					400: "#8080ff",
					500: "#5858ff",
					600: "#3a3aff",
					700: "#1f1fff",
					800: "#1414cc",
					900: "#0a0a99",
					950: "#050566"
				},
				text: "#111827",
				textSecondary: "#6B7280"
			},
			dark: {
				primary: {
					50: "#f4f4ff",
					100: "#e8e8ff",
					200: "#d0d0ff",
					300: "#a8a8ff",
					400: "#8080ff",
					500: "#5858ff",
					600: "#3a3aff",
					700: "#1f1fff",
					800: "#1414cc",
					900: "#0a0a99",
					950: "#050566"
				},
				text: "#F1F5F9",
				textSecondary: "#9CA3AF"
			}
		}
	},
	{
		name: "cosmic", // 宇宙渐变
		palette: {
			light: {
				primary: {
					50: "#f8f7ff",
					100: "#f0efff",
					200: "#e0dfff",
					300: "#c8c0ff",
					400: "#a89fff",
					500: "#7c6eff",
					600: "#6358ff",
					700: "#4a3cff",
					800: "#3525e0",
					900: "#2218c0",
					950: "#1600a0"
				},
				text: "#111827",
				textSecondary: "#6B7280"
			},
			dark: {
				primary: {
					50: "#f8f7ff",
					100: "#f0efff",
					200: "#e0dfff",
					300: "#c8c0ff",
					400: "#a89fff",
					500: "#7c6eff",
					600: "#6358ff",
					700: "#4a3cff",
					800: "#3525e0",
					900: "#2218c0",
					950: "#1600a0"
				},
				text: "#F1F5F9",
				textSecondary: "#9CA3AF"
			}
		}
	},
	{
		name: "emerald-pro",
		palette: {
			// ☀️ 亮色模式
			light: {
				primary: {
					50: "#ecfdf5",
					100: "#d1fae5",
					200: "#a7f3d0",
					300: "#6ee7b7",
					400: "#34d399",
					500: "#10b981", // 标准翡翠绿
					600: "#059669",
					700: "#047857",
					800: "#065f46",
					900: "#064e3b",
					950: "#022c22"
				},
				text: "#10b981",
				textSecondary: "#6B7280"
			},

			// 🌙 暗色模式 (已针对 #27272A 背景优化)
			dark: {
				primary: {
					50: "#064e3b",
					100: "#065f46",
					200: "#047857",
					300: "#059669",
					// [调整] 使用亮色的400作为暗色的500，在深灰背景下更通透
					400: "#6ee7b7",
					500: "#34d399",
					600: "#10b981",
					700: "#a7f3d0",
					800: "#d1fae5",
					900: "#ecfdf5",
					950: "#f0fdf4"
				},
				// [调整] 针对 #27272A 背景，纯白太刺眼，使用 #F9FAFB
				text: "#34d399",
				// [调整] 针对 #27272A 背景，提升了灰色的明度确保可读性
				textSecondary: "#9CA3AF"
			}
		}
	},
	{
		name: "forest-deep", // 深林绿
		palette: {
			light: {
				primary: {
					50: "#f0fdf4",
					100: "#dcfce7",
					200: "#bbf7d0",
					300: "#86efac",
					400: "#4ade80",
					500: "#22c55e",
					600: "#16a34a",
					700: "#15803d",
					800: "#166534",
					900: "#14532d",
					950: "#052e16"
				},
				text: "#111827",
				textSecondary: "#6B7280"
			},
			dark: {
				primary: {
					50: "#f0fdf4",
					100: "#dcfce7",
					200: "#bbf7d0",
					300: "#86efac",
					400: "#4ade80",
					500: "#22c55e",
					600: "#16a34a",
					700: "#15803d",
					800: "#166534",
					900: "#14532d",
					950: "#052e16"
				},
				text: "#F1F5F9",
				textSecondary: "#9CA3AF"
			}
		}
	},
	{
		name: "neon-lime", // 荧光酸柠
		palette: {
			light: {
				primary: {
					50: "#f4fff0",
					100: "#e8ffe0",
					200: "#d0ffc0",
					300: "#b0ff80",
					400: "#90ff40",
					500: "#70ff00",
					600: "#60db00",
					700: "#50b700",
					800: "#409300",
					900: "#306f00",
					950: "#204c00"
				},
				text: "#111827",
				textSecondary: "#6B7280"
			},
			dark: {
				primary: {
					50: "#f4fff0",
					100: "#e8ffe0",
					200: "#d0ffc0",
					300: "#b0ff80",
					400: "#90ff40",
					500: "#70ff00",
					600: "#60db00",
					700: "#50b700",
					800: "#409300",
					900: "#306f00",
					950: "#204c00"
				},
				text: "#F1F5F9",
				textSecondary: "#9CA3AF"
			}
		}
	},
	{
		name: "bamboo", // 竹青国风
		palette: {
			light: {
				primary: {
					50: "#f5fdf8",
					100: "#e8f7ed",
					200: "#d5f0e0",
					300: "#b8e8cc",
					400: "#93d9b0",
					500: "#65c98a",
					600: "#4da671",
					700: "#3d845a",
					800: "#2f6245",
					900: "#1f402f",
					950: "#0f2018"
				},
				text: "#111827",
				textSecondary: "#6B7280"
			},
			dark: {
				primary: {
					50: "#f5fdf8",
					100: "#e8f7ed",
					200: "#d5f0e0",
					300: "#b8e8cc",
					400: "#93d9b0",
					500: "#65c98a",
					600: "#4da671",
					700: "#3d845a",
					800: "#2f6245",
					900: "#1f402f",
					950: "#0f2018"
				},
				text: "#F1F5F9",
				textSecondary: "#9CA3AF"
			}
		}
	}
];

/**
 * 表面色调色板
 */
export const SURFACE_PALETTES = [
	{
		name: "slate",
		palette: {
			0: "#ffffff",
			50: "#f8fafc",
			100: "#f1f5f9",
			200: "#e2e8f0",
			300: "#cbd5e1",
			400: "#94a3b8",
			500: "#64748b",
			600: "#475569",
			700: "#334155",
			800: "#1e293b",
			900: "#0f172a",
			950: "#020617"
		}
	},
	{
		name: "gray",
		palette: {
			0: "#ffffff",
			50: "#f9fafb",
			100: "#f3f4f6",
			200: "#e5e7eb",
			300: "#d1d5db",
			400: "#9ca3af",
			500: "#6b7280",
			600: "#4b5563",
			700: "#374151",
			800: "#1f2937",
			900: "#111827",
			950: "#030712"
		}
	},
	{
		name: "zinc",
		palette: {
			0: "#ffffff",
			50: "#fafafa",
			100: "#f4f4f5",
			200: "#e4e4e7",
			300: "#d4d4d8",
			400: "#a1a1aa",
			500: "#71717a",
			600: "#52525b",
			700: "#3f3f46",
			800: "#27272a",
			900: "#18181b",
			950: "#09090b"
		}
	},
	{
		name: "neutral",
		palette: {
			0: "#ffffff",
			50: "#fafafa",
			100: "#f5f5f5",
			200: "#e5e5e5",
			300: "#d4d4d4",
			400: "#a3a3a3",
			500: "#737373",
			600: "#525252",
			700: "#404040",
			800: "#262626",
			900: "#171717",
			950: "#0a0a0a"
		}
	},
	{
		name: "stone",
		palette: {
			0: "#ffffff",
			50: "#fafaf9",
			100: "#f5f5f4",
			200: "#e7e5e4",
			300: "#d6d3d1",
			400: "#a8a29e",
			500: "#78716c",
			600: "#57534e",
			700: "#44403c",
			800: "#292524",
			900: "#1c1917",
			950: "#0c0a09"
		}
	},
	{
		name: "soho",
		palette: {
			0: "#ffffff",
			50: "#f4f4f4",
			100: "#e8e9e9",
			200: "#d2d2d4",
			300: "#bbbcbe",
			400: "#a5a5a9",
			500: "#8e8f93",
			600: "#77787d",
			700: "#616268",
			800: "#4a4b52",
			900: "#34343d",
			950: "#1d1e27"
		}
	},
	{
		name: "viva",
		palette: {
			0: "#ffffff",
			50: "#f3f3f3",
			100: "#e7e7e8",
			200: "#cfd0d0",
			300: "#b7b8b9",
			400: "#9fa1a1",
			500: "#87898a",
			600: "#6e7173",
			700: "#565a5b",
			800: "#3e4244",
			900: "#262b2c",
			950: "#0e1315"
		}
	},
	{
		name: "ocean",
		palette: {
			0: "#ffffff",
			50: "#fbfcfc",
			100: "#F7F9F8",
			200: "#EFF3F2",
			300: "#DADEDD",
			400: "#B1B7B6",
			500: "#828787",
			600: "#5F7274",
			700: "#415B61",
			800: "#29444E",
			900: "#183240",
			950: "#0c1920"
		}
	}
];

/**
 * 获取指定主色调色板
 * @param name 主色名称
 * @param mode 主题模式（light / dark），默认 light
 * @returns 以 primary- 开头的色值对象
 */
function getPrimary(name: primaryColor, mode: ThemeMode = "light"): Record<string, string> {
	const color = PRIMARY_COLOR_PALETTES.find((c) => c.name === name);
	if (!color) return {};

	const primary = color.palette[mode]?.primary;
	if (!primary) return {};

	const result: Record<string, string> = {};
	Object.entries(primary).forEach(([key, value]) => {
		result[`primary-${key}`] = value;
	});
	return result;
}

/**
 * 获取指定表面色调色板
 * @param name 表面色名称
 * @returns 以 surface-开头的色值对象，0为 surface
 */
function getSurface(name: surfaceColor): Record<string, string> {
	const color = SURFACE_PALETTES.find((c) => c.name == name);
	if (!color) return {};
	const result: Record<string, string> = {};
	Object.entries(color.palette).forEach(([key, value]) => {
		result[key == "0" ? "surface" : `surface-${key}`] = value;
	});
	return result;
}

// 获取项目根目录
const resolve = (dir: string) => join(__dirname, dir);

export default {
	content: [resolve("./**/*.{uvue,vue}"), "!**/node_modules/**", "!**/dist/**"],
	darkMode: "class",
	theme: {
		extend: {
			colors: {
				...getPrimary("emerald-pro"),
				...getSurface("zinc"),

				background: {
					light: "#fff",
					dark: "#212121"
				},
				text: {
					light: "#000",
					dark: "#fff"
				},
				// ✅ 成功状态：偏深绿色，避免和主色冲突
				success: {
					DEFAULT: "#1DA674",
					light: "#1DA674",
					dark: "#117552",
					50: "#E7F8F1",
					100: "#C7F0DF",
					200: "#A1E6C9",
					300: "#71D3B0",
					400: "#44C59B",
					500: "#1DA674",
					600: "#158D62",
					700: "#117552",
					800: "#0E5C42",
					900: "#0B4935"
				},

				// ✅ 警告状态：亮黄橙色，亲和易读
				warning: {
					DEFAULT: "#F59E0B",
					light: "#F59E0B",
					dark: "#B45309",
					50: "#FFFAEB",
					100: "#FFF3C7",
					200: "#FDE68A",
					300: "#FCD34D",
					400: "#FBBF24",
					500: "#F59E0B",
					600: "#D97706",
					700: "#B45309",
					800: "#92400E",
					900: "#78350F"
				},

				// ✅ 错误状态：经典错误红，无需调整
				error: {
					DEFAULT: "#EF4444",
					light: "#EF4444",
					dark: "#B91C1C",
					50: "#FEF2F2",
					100: "#FEE2E2",
					200: "#FECACA",
					300: "#FCA5A5",
					400: "#F87171",
					500: "#EF4444",
					600: "#DC2626",
					700: "#B91C1C",
					800: "#991B1B",
					900: "#7F1D1D"
				}
			},
			fontSize: {
				md: ["1rem", "1.5rem"]
			},
			scale: {
				"80": "0.8"
			}
		}
	},
	corePlugins: {
		preflight: false
	}
} as Config;

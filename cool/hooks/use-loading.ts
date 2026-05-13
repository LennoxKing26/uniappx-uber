import { ref, type Ref } from "vue";

// 最好顺手给个明确的返回类型，在 UTS 里能省掉 99% 的类型推导报错
export type LoadingHook = {
	loading: Ref<boolean>;
	startLoading: () => void;
	endLoading: () => void;
};

export function useLoading(): LoadingHook {
	const loading = ref(false);

	// 核心修复：把 function startLoading() 改成箭头函数变量
	const startLoading = () => {
		loading.value = true;
	};

	// 核心修复：把 function endLoading() 改成箭头函数变量
	const endLoading = () => {
		loading.value = false;
	};

	return {
		loading,
		startLoading,
		endLoading
	};
}

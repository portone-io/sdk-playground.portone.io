import { reset as resetV2 } from "../../state/v2";
import {
	codePreviewSignal,
	configObjectSignal,
	fieldSignals,
	fields,
	isEmptyJsonSignal,
	jsonTextSignal,
	jsonValueSignal,
	reset,
} from "../../state/v2-pay";
import { View } from "./View";
import { ForQa } from "./v2";

const easyPay = fields.easyPay;
const easyPayProvider = easyPay.input.fields.easyPayProvider;

// KCP V2 로켓페이는 일반결제에서만 제안한다.
const requestPaymentFields = {
	...fields,
	easyPay: {
		...easyPay,
		input: {
			...easyPay.input,
			fields: {
				...easyPay.input.fields,
				easyPayProvider: {
					...easyPayProvider,
					input: {
						...easyPayProvider.input,
						options: [
							...new Set([...easyPayProvider.input.options, "ROCKET_PAY"]),
						],
					},
				},
			},
		},
	},
};

export default function () {
	return (
		<View
			forQa={<ForQa />}
			fields={requestPaymentFields}
			fieldSignals={fieldSignals}
			jsonTextSignal={jsonTextSignal}
			jsonValueSignal={jsonValueSignal}
			codePreviewSignal={codePreviewSignal}
			isEmptyJsonSignal={isEmptyJsonSignal}
			configObjectSignal={configObjectSignal}
			onReset={() => {
				reset();
				resetV2();
			}}
		/>
	);
}

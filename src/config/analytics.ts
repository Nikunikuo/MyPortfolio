/**
 * GA4 / Google Search Console の計測設定。
 *
 * 1) ローカル・ホスティングの環境変数で設定する方法（推奨）:
 *    - PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
 *    - PUBLIC_GSC_VERIFICATION=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
 *
 * 2) 静的サイトに直書きしたい場合は、下のフォールバック定数に値を設定してください。
 */
const FALLBACK_GA_MEASUREMENT_ID = 'G-J6JS20D7K7';
const FALLBACK_GSC_VERIFICATION = '';

export const analyticsConfig = {
	gaMeasurementId: (
		import.meta.env.PUBLIC_GA_MEASUREMENT_ID ?? FALLBACK_GA_MEASUREMENT_ID
	).trim(),
	gscVerification: (
		import.meta.env.PUBLIC_GSC_VERIFICATION ?? FALLBACK_GSC_VERIFICATION
	).trim(),
} as const;

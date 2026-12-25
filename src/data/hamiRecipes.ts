import recipeCollection from './hami-recipes.json';
import parfaitRecipe from './hami-parfait-recipe.json';
import phase2RecipeCollection from './hami-recipes-phase2.json';

export type SourceType = 'episode_fact' | 'household_proposal' | 'safety_guidance';

type RecipeMeta = {
	episodeNumber: number;
	youtubeId?: string;
	releaseLabel?: string;
	hasGeneratedMedia: boolean;
	episodeNumberUnconfirmed?: boolean;
	badgeLabel?: string;
	seoTitle: string;
	seoDescription: string;
	totalTimeIso: string;
	recipeCategory: string;
	recipeCuisine: string;
	keywords: string[];
};

const recipeMetaBySlug: Record<string, RecipeMeta> = {
	'butter-rayu-tkg': {
		episodeNumber: 1,
		youtubeId: 'vose8t_6i-o',
		hasGeneratedMedia: false,
		seoTitle: 'バターラー油卵かけご飯（TKG）の作り方｜5分で濃厚アレンジレシピ | ハミちゃんの日常飯',
		seoDescription:
			'熱いご飯にバターを溶かし、卵とラー油を回しかける濃厚TKGの作り方（1人分・約5分）。バターを先に溶かすコツや生卵の注意点まで、アニメ『ハミちゃんの日常飯』背徳の卵かけご飯編の再現レシピを8手順で紹介。',
		totalTimeIso: 'PT5M',
		recipeCategory: 'ご飯もの',
		recipeCuisine: '和食',
		keywords: ['卵かけご飯 アレンジ', 'TKG バター ラー油', '夜食 簡単 5分', 'ハミちゃんの日常飯 レシピ'],
	},
	'kissaten-napolitan': {
		episodeNumber: 2,
		youtubeId: 'Piyz9IQu_Zc',
		hasGeneratedMedia: false,
		seoTitle: '喫茶店風ナポリタンの作り方｜ケチャップを焼く昔ながらの王道レシピ | ハミちゃんの日常飯',
		seoDescription:
			'ケチャップをしっかり焼いて甘みを引き出す、喫茶店風の昔ながらナポリタンの作り方（2人分・約25分）。麺を長めにゆでるコツやウインナー・ピーマンの炒め順を、『ハミちゃんの日常飯』黄金のナポリタン編の再現レシピで解説。',
		totalTimeIso: 'PT25M',
		recipeCategory: 'パスタ',
		recipeCuisine: '洋食',
		keywords: ['喫茶店 ナポリタン 作り方', 'ケチャップ 焼く ナポリタン', '昔ながら ナポリタン レシピ', 'ハミちゃんの日常飯'],
	},
	'cinema-three-hotdogs': {
		episodeNumber: 3,
		youtubeId: 'nK4XO9wyGe8',
		hasGeneratedMedia: true,
		seoTitle: 'ホットドッグの作り方3種アレンジ｜プレーン・チーズ・刻み野菜レシピ | ハミちゃんの日常飯',
		seoDescription:
			'家で楽しめるホットドッグ3種（プレーン・とろけるチーズ・刻み野菜スペシャル）の作り方（約25分）。パンがべたつかない野菜の水切りコツや焼き方を、『ハミちゃんの日常飯』魅惑のホットドッグ編の再現レシピで紹介。',
		totalTimeIso: 'PT25M',
		recipeCategory: 'パン・軽食',
		recipeCuisine: '洋食',
		keywords: ['ホットドッグ アレンジ レシピ', 'チーズ ホットドッグ 作り方', 'おうち映画館 ごはん', 'ハミちゃんの日常飯'],
	},
	'karaage-crisp-reheat': {
		episodeNumber: 4,
		youtubeId: '9_MwKwJKtds',
		hasGeneratedMedia: false,
		seoTitle: '唐揚げの温め直しをサクサクに！レンジ＋トースター4分の復活レシピ | ハミちゃんの日常飯',
		seoDescription:
			'スーパーの惣菜唐揚げを揚げたて風のサクサク食感に戻す温め直し手順（約10分）。電子レンジで中を温め、しわホイル＋トースター約4分で衣を復活。アルミホイルの注意点も、『ハミちゃんの日常飯』復活のからあげ編より紹介。',
		totalTimeIso: 'PT10M',
		recipeCategory: 'おかず・リベイク',
		recipeCuisine: '和食',
		keywords: ['唐揚げ 温め直し サクサク', '惣菜 唐揚げ トースター レンジ', '唐揚げ 復活 4分', 'ハミちゃんの日常飯'],
	},
	'double-cheese-ham-toast': {
		episodeNumber: 5,
		youtubeId: '68pRZfUvvuQ',
		hasGeneratedMedia: false,
		seoTitle: 'ハムチーズトーストの作り方｜チーズ2枚×マヨでこんがり簡単レシピ | ハミちゃんの日常飯',
		seoDescription:
			'食パンにハム2枚、スライスチーズ2枚、マヨネーズを重ねてトースターで焼く濃厚ハムチーズトーストの作り方（1人分・約10分）。焦がさずこんがり仕上げる焼き方のコツを『ハミちゃんの日常飯』深夜のトースト編より紹介。',
		totalTimeIso: 'PT10M',
		recipeCategory: 'トースト・朝食',
		recipeCuisine: '洋食',
		keywords: ['ハムチーズトースト マヨネーズ', 'チーズトースト 2枚 作り方', '簡単 朝食 トースト', 'ハミちゃんの日常飯'],
	},
	'friendship-fuwatoro-omurice': {
		episodeNumber: 6,
		youtubeId: 'exdRnPs4628',
		hasGeneratedMedia: true,
		seoTitle: 'ふわとろオムライスの作り方｜チキンライスと半熟卵の簡単おうちレシピ | ハミちゃんの日常飯',
		seoDescription:
			'ケチャップライスにふわふわ半熟卵をのせる王道オムライスの作り方（2人分・約30分）。一人分ずつ卵をきれいに焼く火加減のコツやしっかり火を通す調整法を、『ハミちゃんの日常飯』友情のふわとろオムライス編より解説。',
		totalTimeIso: 'PT30M',
		recipeCategory: '洋食・ご飯もの',
		recipeCuisine: '洋食',
		keywords: ['ふわとろ オムライス 作り方', '半熟卵 オムライス コツ', 'チキンライス レシピ', 'ハミちゃんの日常飯'],
	},
	'tuna-tomato-hot-sand': {
		episodeNumber: 7,
		youtubeId: 'hg6qIefyr_I',
		hasGeneratedMedia: false,
		seoTitle: 'ツナマヨホットサンドの作り方｜トマトとレタスが水っぽくならないコツ | ハミちゃんの日常飯',
		seoDescription:
			'ツナマヨ・レタス・トマトを挟むカリッと香ばしいホットサンドの作り方（2人分・約20分）。ツナやトマトの水切りコツと挟む順番を、『ハミちゃんの日常飯』忘却のホットサンド編のおうち再現レシピで8手順解説。',
		totalTimeIso: 'PT20M',
		recipeCategory: 'パン・軽食',
		recipeCuisine: '洋食',
		keywords: ['ツナマヨ ホットサンド 作り方', 'トマト ホットサンド 水っぽくならない', 'ホットサンドメーカー レシピ', 'ハミちゃんの日常飯'],
	},
	'dreamy-anko-taiyaki': {
		episodeNumber: 8,
		youtubeId: 'Xyd7OFZuNN0',
		hasGeneratedMedia: true,
		seoTitle: 'おうちたい焼きの作り方｜ホットケーキミックスでしっぽまであんこレシピ | ハミちゃんの日常飯',
		seoDescription:
			'ホットケーキミックスと市販のつぶあんで作る手作りたい焼きの作り方（4匹分・約30分）。生地を休ませる時間やしっぽまであんこが届く整え方を、『ハミちゃんの日常飯』夢幻のたいやき編より紹介。',
		totalTimeIso: 'PT30M',
		recipeCategory: '和菓子・おやつ',
		recipeCuisine: '和食',
		keywords: ['たい焼き 作り方 ホットケーキミックス', '手作り たい焼き つぶあん', 'たい焼き器 レシピ', 'ハミちゃんの日常飯'],
	},
	'hardboiled-caramel-pudding': {
		episodeNumber: 9,
		youtubeId: 'EiPHsyd9FbU',
		hasGeneratedMedia: true,
		seoTitle: '固めプリンの作り方｜ほろ苦カラメルの昔ながらレトロ焼きプリンレシピ | ハミちゃんの日常飯',
		seoDescription:
			'卵・牛乳・砂糖で作る、すの立たない滑らかな固めプリンの作り方（4人分）。ほろ苦カラメルの見極めと150℃湯せん焼きのコツを、『ハミちゃんの日常飯』プリンの事情編のおうち再現レシピで丁寧に解説。',
		totalTimeIso: 'PT50M',
		recipeCategory: 'スイーツ',
		recipeCuisine: '洋食',
		keywords: ['固めプリン 作り方', 'ほろ苦 カラメル プリン', '湯せん焼き プリン レシピ', 'ハミちゃんの日常飯'],
	},
	'fried-egg-breakfast-war': {
		episodeNumber: 10,
		youtubeId: 'wqFMN1CoDXQ',
		hasGeneratedMedia: true,
		seoTitle: '半熟目玉焼きのきれいな焼き方｜白身しっかり黄身とろり朝食プレート | ハミちゃんの日常飯',
		seoDescription:
			'白身はきちんと固まり黄身はとろりと流れる半熟目玉焼きの焼き方（2人分・約15分）。小鉢から落とすコツや水と蓋での蒸し焼き、しょうゆ・ソース食べ比べを『ハミちゃんの日常飯』目玉焼き戦争編より紹介。',
		totalTimeIso: 'PT15M',
		recipeCategory: '朝食・卵料理',
		recipeCuisine: '和食',
		keywords: ['半熟 目玉焼き 焼き方', '目玉焼き 水 蓋 蒸し焼き', '目玉焼き 醤油 ソース', 'ハミちゃんの日常飯'],
	},
	'chiles-en-nogada-two-ways': {
		episodeNumber: 11,
		youtubeId: 'ZaEJX0P4Ggg',
		hasGeneratedMedia: false,
		seoTitle: 'チレス・エン・ノガーダの作り方｜くるみソースとザクロのメキシコ料理 | ハミちゃんの日常飯',
		seoDescription:
			'ポブラノチレに肉と果物のピカディージョを詰め、白いクルミソース（ノガーダ）とザクロで仕上げるチレス・エン・ノガーダの作り方（2人分・約90分）。衣あり・なし2通りの仕立てを『ハミちゃんの日常飯』より解説。',
		totalTimeIso: 'PT90M',
		recipeCategory: 'メイン料理',
		recipeCuisine: 'メキシコ料理',
		keywords: ['チレス・エン・ノガーダ 作り方', 'ノガーダ くるみソース レシピ', 'メキシコ料理 再現', 'ハミちゃんの日常飯'],
	},
	'ameoto-yaki-gyoza': {
		episodeNumber: 12,
		youtubeId: 'o-uS71tairk',
		hasGeneratedMedia: false,
		seoTitle: 'パリパリ焼き餃子の作り方｜キャベツ塩もみと蒸し焼き音で決める12個レシピ | ハミちゃんの日常飯',
		seoDescription:
			'底はカリッと中ジューシーな手作り焼き餃子12個の作り方（2人分・約35分）。キャベツの塩もみ水切り、水60mlの蒸し焼きからごま油仕上げのタイミングを、『ハミちゃんの日常飯』雨音の焼き餃子編より8手順で解説。',
		totalTimeIso: 'PT35M',
		recipeCategory: '中華・おかず',
		recipeCuisine: '中華',
		keywords: ['手作り 焼き餃子 作り方', '餃子 キャベツ 塩もみ 水切り', '餃子 蒸し焼き パリパリ コツ', 'ハミちゃんの日常飯'],
	},
	'home-spicy-miso-ramen': {
		episodeNumber: 13,
		youtubeId: 'qhDBoc90boE',
		hasGeneratedMedia: true,
		seoTitle: '激辛味噌ラーメンの作り方｜豆板醤と一味で辛さ調整できる旨辛おうちレシピ | ハミちゃんの日常飯',
		seoDescription:
			'味噌・豆板醤・一味唐辛子・ラー油で作る、辛さを少しずつ足せる旨辛味噌ラーメンの作り方（2人分・約30分）。肉そぼろ炒めの香ばしさと猫舌対策の楽しみ方を、『ハミちゃんの日常飯』激辛のラーメン編より解説。',
		totalTimeIso: 'PT30M',
		recipeCategory: '麺類',
		recipeCuisine: '中華',
		keywords: ['激辛 味噌ラーメン 作り方', '豆板醤 辛味噌ラーメン レシピ', 'おうちラーメン 旨辛', 'ハミちゃんの日常飯'],
	},
	'nostalgic-rendang': {
		episodeNumber: 14,
		youtubeId: 'vyYJYYfK98A',
		hasGeneratedMedia: false,
		seoTitle: 'ビーフルンダンの作り方｜ココナッツミルクとスパイスで煮込む本格レシピ | ハミちゃんの日常飯',
		seoDescription:
			'牛肉500gを濃厚ココナッツミルクと香味スパイスペーストでほろほろに煮詰めるインドネシア料理・ビーフルンダンの作り方（3人分・約3時間）。焦がさず濃い茶色に煮詰めるコツを『ハミちゃんの日常飯』郷愁のルンダン編より紹介。',
		totalTimeIso: 'PT3H',
		recipeCategory: '煮込み料理',
		recipeCuisine: 'インドネシア料理',
		keywords: ['ビーフルンダン 作り方', 'ルンダン ココナッツミルク レシピ', 'インドネシア料理 牛肉 煮込み', 'ハミちゃんの日常飯'],
	},
	'akutan-stewed-hamburg': {
		episodeNumber: 15,
		episodeNumberUnconfirmed: true,
		badgeLabel: 'AKUTAN',
		youtubeId: '-sxfuDfWgAg',
		hasGeneratedMedia: false,
		seoTitle: '煮込みハンバーグの作り方｜フライパンでふっくらデミソース＆辛味別添えレシピ | ハミちゃんの日常飯',
		seoDescription:
			'フライパンひとつで作る三人前のデミグラス煮込みハンバーグの作り方（3人分・約40分）。サイズ違いでも中心まで火を通すコツや、辛味ソース別添え・猫型にんじんの盛り付けを『ハミちゃんの日常飯』あくたんの日常編より紹介。',
		totalTimeIso: 'PT40M',
		recipeCategory: 'メイン料理',
		recipeCuisine: '洋食',
		keywords: ['煮込みハンバーグ 作り方 フライパン', 'デミグラス ハンバーグ レシピ 3人分', 'ハンバーグ ふっくら コツ', 'ハミちゃんの日常飯'],
	},
	'favorite-parfait-party': {
		episodeNumber: 16,
		episodeNumberUnconfirmed: true,
		badgeLabel: 'PARFAIT PARTY',
		youtubeId: '0-LZ7_sGK38',
		hasGeneratedMedia: true,
		seoTitle: 'おうちフルーツパフェの作り方3種｜苺ピスタチオ・マンゴー・ラズベリー | ハミちゃんの日常飯',
		seoDescription:
			'市販アイスやゼリーを重ねて作るおうちフルーツパフェ3種（苺とピスタチオ／完熟マンゴー／ラズベリーミルフィーユ）の作り方（約30分）。層が崩れずきれいに見える重ね方を『ハミちゃんの日常飯』パフェ編より紹介。',
		totalTimeIso: 'PT30M',
		recipeCategory: 'スイーツ',
		recipeCuisine: '洋食',
		keywords: ['おうち パフェ 作り方', 'フルーツパフェ 重ね方 コツ', 'いちご ピスタチオ パフェ レシピ', 'ハミちゃんの日常飯'],
	},
	'twin-katsudon': {
		episodeNumber: 17,
		episodeNumberUnconfirmed: true,
		badgeLabel: 'KATSUDON',
		youtubeId: 'XY7RDIplJZg',
		hasGeneratedMedia: false,
		seoTitle: '卵とじカツ丼＆ソースカツ丼の作り方｜とろとろ派とサクサク派を同時に作るレシピ | ハミちゃんの日常飯',
		seoDescription:
			'だし香るとろとろ卵とじカツ丼と、衣が鳴るサクサクのソースカツ丼を2杯同時に仕上げる作り方（2人分・約35分）。卵を2回に分けるコツやソースが染みすぎない絡め方を、『ハミちゃんの日常飯』双璧のカツ丼編より解説。',
		totalTimeIso: 'PT35M',
		recipeCategory: '丼もの',
		recipeCuisine: '和食',
		keywords: ['卵とじ カツ丼 作り方 とろとろ', 'ソースカツ丼 レシピ サクサク', 'カツ丼 割り下 比率', 'ハミちゃんの日常飯'],
	},
	'linsu-egg-chahan': {
		episodeNumber: 18,
		episodeNumberUnconfirmed: true,
		badgeLabel: 'CHAHAN',
		youtubeId: 'mSerpmgt3QI',
		hasGeneratedMedia: false,
		seoTitle: '町中華風パラパラチャーハンの作り方｜卵・焼豚・青ねぎの王道シンプルレシピ | ハミちゃんの日常飯',
		seoDescription:
			'家庭のコンロでパラッと香ばしく作る町中華風チャーハンの作り方（1人分・約15分）。卵が半熟のうちにご飯を合わせる手順と鍋肌しょうゆの香りづけを、『ハミちゃんの日常飯』紛失のチャーハン編（林素登場回）より紹介。',
		totalTimeIso: 'PT15M',
		recipeCategory: 'ご飯もの',
		recipeCuisine: '中華',
		keywords: ['チャーハン 作り方 パラパラ', '町中華 チャーハン レシピ シンプル', '卵 焼豚 ねぎ チャーハン', 'ハミちゃんの日常飯'],
	},
	'kaiten-katayakisoba': {
		episodeNumber: 19,
		episodeNumberUnconfirmed: true,
		badgeLabel: 'YAKISOBA',
		youtubeId: 'DjfHjLy1CG0',
		hasGeneratedMedia: false,
		seoTitle: '五目あんかけカタ焼きそばの作り方｜エビとうずらの卵で水戻りしないとろみレシピ | ハミちゃんの日常飯',
		seoDescription:
			'パリパリ揚げ麺にエビ・豚肉・うずらの卵・白菜の熱々五目あんをかけるカタ焼きそばの作り方（2〜3人分・約25分）。とろみがシャバシャバにならない火入れのコツを、『ハミちゃんの日常飯』回転のカタ焼きそば編より解説。',
		totalTimeIso: 'PT25M',
		recipeCategory: '麺類',
		recipeCuisine: '中華',
		keywords: ['かた焼きそば 作り方 あんかけ', '五目あんかけ 焼きそば レシピ', 'あんかけ とろみ 水戻りしない', 'ハミちゃんの日常飯'],
	},
	'flying-hotcake': {
		episodeNumber: 20,
		episodeNumberUnconfirmed: true,
		badgeLabel: 'HOTCAKE',
		youtubeId: 'On2j6cLnock',
		hasGeneratedMedia: false,
		seoTitle: 'ふっくら厚焼きホットケーキの焼き方｜濡れ布巾と弱火で喫茶店風に仕上げるコツ | ハミちゃんの日常飯',
		seoDescription:
			'ホットケーキミックスで厚くふっくら焼き上げる喫茶店風ホットケーキの作り方（3〜4枚分・約25分）。ダマを残す混ぜ方、濡れ布巾の温度調整、気泡で返すタイミングを『ハミちゃんの日常飯』飛翔のホットケーキ編より解説。',
		totalTimeIso: 'PT25M',
		recipeCategory: 'おやつ・朝食',
		recipeCuisine: '洋食',
		keywords: ['ホットケーキ ふっくら 焼き方 コツ', '厚焼き ホットケーキ 濡れ布巾', 'ホットケーキミックス 喫茶店風', 'ハミちゃんの日常飯'],
	},
	'midnight-wiener-don': {
		episodeNumber: 21,
		episodeNumberUnconfirmed: true,
		badgeLabel: 'MISSION',
		youtubeId: 'h2GPU6QLrAA',
		hasGeneratedMedia: false,
		seoTitle: 'パリッと醤油だれウインナー丼の作り方｜フライパン一つ7分で絶品深夜飯レシピ | ハミちゃんの日常飯',
		seoDescription:
			'あらびきウインナーを少量の水でボイル焼きにしてパリッと仕上げ、旨みたっぷりの甘辛醤油だれを回しかけるウインナー丼の作り方（1人分・約7分）。一味アレンジも、『ハミちゃんの日常飯』深夜2時の極秘潜入ミッション編より紹介。',
		totalTimeIso: 'PT7M',
		recipeCategory: '丼もの・夜食',
		recipeCuisine: '和食',
		keywords: ['ウインナー丼 レシピ 簡単', 'ウインナー 醤油だれ 丼', '深夜飯 簡単 10分以内', 'ハミちゃんの日常飯'],
	},
	'garlic-butter-steak-don': {
		episodeNumber: 22,
		episodeNumberUnconfirmed: true,
		badgeLabel: 'RICE',
		youtubeId: 'w6ghohY_Mc0',
		hasGeneratedMedia: false,
		seoTitle: 'にんにくバター醤油ステーキ丼の作り方｜フライパンのたれまで味わうレシピ | ハミちゃんの日常飯',
		seoDescription:
			'厚切りステーキを焼いた脂でにんにくとバターを熱し、醤油を加えたたれをごはんにかけるステーキ丼の作り方（2人分・約30分）。焼き時間と休ませ方も、『ハミちゃんの日常飯』聖夜の白ごはん編より紹介。',
		totalTimeIso: 'PT30M',
		recipeCategory: '丼もの・主食',
		recipeCuisine: '和食',
		keywords: ['ステーキ丼 レシピ', 'にんにくバター醤油 ステーキ', 'ステーキ 焼き方 フライパン', 'ハミちゃんの日常飯'],
	},
	'herb-butter-roast-legs': {
		episodeNumber: 23,
		episodeNumberUnconfirmed: true,
		badgeLabel: 'XMAS',
		youtubeId: '7wW70qR-wKw',
		hasGeneratedMedia: false,
		seoTitle: '骨付き鶏もも肉のハーブバターローストの作り方｜クリスマスのオーブン料理 | ハミちゃんの日常飯',
		seoDescription:
			'骨付き鶏もも肉にローズマリーとタイムのハーブバターを塗り、レモンや野菜とオーブンで焼くローストの作り方（4人分・約1時間20分）。中心温度の確かめ方も、『ハミちゃんの日常飯』かぶりつきクリスマス編より紹介。',
		totalTimeIso: 'PT1H20M',
		recipeCategory: '主菜・オーブン料理',
		recipeCuisine: '洋食',
		keywords: ['ローストチキンレッグ レシピ', '骨付き鶏もも肉 オーブン', 'ハーブバター チキン', 'クリスマス チキン レシピ', 'ハミちゃんの日常飯'],
	},
	'strawberry-santa-cake': {
		episodeNumber: 23,
		episodeNumberUnconfirmed: true,
		badgeLabel: 'XMAS',
		youtubeId: '7wW70qR-wKw',
		hasGeneratedMedia: false,
		seoTitle: 'いちごサンタのショートケーキの作り方｜18cm型のクリスマスケーキ | ハミちゃんの日常飯',
		seoDescription:
			'共立てのスポンジを焼き、生クリームといちごで仕上げて、チョコペンで顔を描いたいちごサンタをのせるショートケーキの作り方（18cm型・約2時間）。『ハミちゃんの日常飯』かぶりつきクリスマス編より紹介。',
		totalTimeIso: 'PT2H',
		recipeCategory: 'デザート・ケーキ',
		recipeCuisine: '洋菓子',
		keywords: ['いちごサンタ 作り方', 'クリスマスケーキ レシピ 18cm', 'ショートケーキ 手作り', 'ハミちゃんの日常飯'],
	},
};

export const recipes = [
	...recipeCollection.recipes,
	parfaitRecipe,
	...phase2RecipeCollection.recipes,
]
	.map((recipe) => {
		const meta = recipeMetaBySlug[recipe.slug];

		if (!meta) {
			throw new Error(`Missing Hami recipe metadata for ${recipe.slug}`);
		}

		return { ...recipe, meta };
	})
	.sort((a, b) => a.meta.episodeNumber - b.meta.episodeNumber);

export type HamiRecipe = (typeof recipes)[number];

export const sourceTypeLegend = recipeCollection.sourceTypeLegend;

export function recipePath(slug: string) {
	return `/hami-preview/recipes/${slug}/`;
}

export function episodeImagePath(slug: string, fileName: string) {
	const avifName = fileName.replace(/\.(?:png|jpe?g|webp)$/i, '.avif');
	return `/images/hami/recipes/episodes/${slug}/${avifName}`;
}

export function episodeSocialImagePath(slug: string, fileName: string) {
	return `/images/hami/recipes/episodes/${slug}/${fileName}`;
}

export function generatedImagePath(
	slug: string,
	kind: 'ingredients' | 'process'
) {
	return `/images/hami/recipes/generated/${slug}/${kind}.avif`;
}

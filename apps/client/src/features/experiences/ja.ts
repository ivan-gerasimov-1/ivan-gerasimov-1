import type { TJobDescriptions } from "./types.ts";

export const descriptions: TJobDescriptions = {
	fundraiseUp: {
		country: "米国",
		position: "フルスタックエンジニア",
		additional: "開発チームリーダー、テックリード",
		description: "非営利団体向けの寄付募集プラットフォーム",
		summary:
			"主力製品である寄付決済システムの開発チームに所属。2022年末時点で、1日あたりのアクティブユーザー数は300万人に達しました。開発メンバーとして参加し、1年半で5人のチームを率いる立場に。フロントエンドのアーキテクチャ設計、新機能の実装計画の策定、技術文書の作成、チーム運営を担当しました。",
		achievements: [
			"全社の技術スタックにわたる国際化対応を主導。フロントエンドとバックエンドの設計を担い、4つの開発チームを取りまとめ、新しい翻訳を継続的に本番環境へ反映する仕組みを構築しました。これを機に、会社は米国・カナダ以外の市場にも進出しました。",
			"ローカルファーストのアーキテクチャを設計し、VueからReactへの移行を推進。MVPで成果を上げた後、開発と導入を完遂したチームのリーダーを務めました。このチームはその後、主力製品の開発を担うようになりました。クリーンアーキテクチャの採用でビジネスロジックとUIを完全に分離し、安定性を高め、リリースのサイクルを短縮しました。",
			"決済システムから切り出したビジネスロジックを最小限の変更で再利用し、新製品をリリース。開発の複雑さや工数を増やすことなく、顧客が複数の決済画面から選べるようにしました。",
		],
		skills: `
				#react #testing-library #css-modules #sass #vue #vuex #storybook #webpack
				#node.js #koa #nestjs #mongodb #clickhouse #sentry #stripe
				#ddd #clean-architecture
			`,
	},
	connio: {
		country: "カナダ",
		position: "フロントエンドエンジニア",
		additional: "",
		description: "ネットワーク接続製品や産業システム向けのIoTプラットフォーム",
		summary:
			"特定プロジェクトのUI開発者として入社し、徐々にNode.jsを含むフロントエンド開発全般を担当するようになりました。UI開発リーダーのもとで経験を積み、開発者3人のチームも率いました。最後の1年間は創業者やCTOと直接仕事をし、UIや製品全体の開発方針について議論に加わりました。",
		achievements: [
			"主力アプリを最適化し、メモリ使用量を数GBから数百MBに削減しました。",
			"顧客ごとの業務要件に合わせて新たなプロジェクトを設計し、立ち上げました。",
			"主力アプリの主要機能を組み込んだVS Code拡張機能を開発し、顧客の作業手順を大幅に簡素化しました。",
		],
		skills: `
				#react #react-router #redux #redux-thunk #react-hook-form #css-modules
				#sass #node.js #angularjs #vue #express.js #koa #vscode-extension
				#node-red #docker
			`,
	},
	arm: {
		country: "英国",
		position: "フロントエンドエンジニア",
		additional: "",
		description: "多数の通信端末を一元管理するための企業向けeSIMプラットフォーム",
		summary:
			"リード開発者としてARMの開発チームや経営陣と連携し、企業向けの新しいeSIM管理プラットフォーム「Kigen」のUIを開発しました。",
		achievements: [
			"アプリの基盤を設計し、プレゼンテーション用のMVPを開発。開発を継続するための資金獲得につなげました。",
			"UI開発者3人の作業を取りまとめました。",
			"1年間に複数回のリリースを重ね、ARM社内の利用部門の要件を満たすUIに仕上げました。",
		],
		skills: `
				#react #react-router #redux-saga #styled-components #node.js #koa
				#web-sockets
			`,
	},
	efResearch: {
		country: "カナダ",
		position: "フロントエンドエンジニア",
		additional: "",
		description: "幅広い業界向けにWeb・モバイルアプリを受託開発する企業",
		summary:
			"複数のプロジェクトでUI開発を担当しました。主にAngularJS、React Native、Cordovaを使い、各プラットフォームの特性や顧客の業務要件に合わせてUIを構築しました。",
		achievements: [
			"React Nativeで企業のインシデント対応用モバイルアプリを開発しました。",
			"Canadian Cricket League向けに、チーム管理や大会運営を支援するダッシュボードを開発しました。",
			"石油取引会社向けのダッシュボードを開発しました。",
			"Cordovaを使い、対象物の撮影、位置情報の取得、作業時間の記録ができる現場スタッフ向けアプリを開発しました。",
		],
		skills: `
				#angularjs #react #react-native #css-modules #sass #redux #webpack
				#node.js #cordova
			`,
	},
	postcardAndTag: {
		country: "シンガポール",
		position: "フロントエンドエンジニア",
		additional: "",
		description: "旅行・宿泊業界向けのWebサービスを自社開発する企業",
		summary:
			"UI開発者としてキャリアをスタートし、当初はHTMLとCSSによる実装を担当しました。次第に既存のJavaScriptコードのリファクタリングを手がけるようになり、その後はAngularJSと一部Reactを使った新機能開発に取り組みました。",
		achievements: [
			"マークアップの構造を整理し、品質を向上させました。",
			"アクセス解析サービスのMixpanelを導入しました。",
			"ホテル予約モジュールを設計・開発しました。",
			"Gulp.jsのビルド処理を最適化し、所要時間を1分半から数十秒に短縮しました。",
		],
		skills: `
				#angularjs #gulp #react #webpack #html #css #less
			`,
	},
};

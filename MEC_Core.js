/*:
 * @target MZ
 * @plugindesc 🌿 Minto Engine Core v1.0 (M.E.C.) — 共通基幹エンジン by MintoSoft
 * @author MintoSoft
 * @help
 * -------------------------------------------------------
 * 🧩 Minto Engine Core v1.0
 * -------------------------------------------------------
 * MintoSoft 全作品の共通基盤となる Core モジュール。
 * 以下のMECシリーズと連携して最適化を行います。
 *
 *  - MEC_WorkerLoader.js   (JSON並列＋キャッシュ)
 *  - MEC_Optimizer.js      (FPS・メモリ最適化)
 *  - MEC_LoaderUI.js       (起動画面UI：任意)
 *  - MEC_DevTools.js       (開発支援・デバッグ)
 *
 * ⚙️ 基本仕様
 *   - グローバル変数名: MEC
 *   - テーマカラー: ミントグリーン (#7fffd4)
 *   - 著作権表記: © MintoSoft
 *
 * 💬 コンソールでの確認
 *   起動時に [M.E.C.] ロゴとバージョンが表示されます。
 *   他モジュールのロード状況も自動検出。
 *
 * -------------------------------------------------------
 * Powered by Minto Engine Core (M.E.C.)
 * -------------------------------------------------------
 */

(() => {
  const MEC = {};
  MEC.name = "Minto Engine Core";
  MEC.version = "1.0.0";
  MEC.author = "MintoSoft";
  MEC.color = "#7fffd4"; // ミントグリーン
  MEC.modules = {};

  // ====== ロゴ出力 ======
  function logBanner() {
    const style1 = "color:#7fffd4;font-weight:bold;";
    const style2 = "color:#cccccc;";
    console.log("%c🌿 Minto Engine Core%c v" + MEC.version + " — © MintoSoft", style1, style2);
  }

  // ====== モジュール検出 ======
  function detectModules() {
    const known = [
      { key: "WorkerLoader", desc: "JSON並列＋キャッシュ" },
      { key: "Optimizer", desc: "FPS・メモリ最適化" },
      { key: "LoaderUI", desc: "起動画面UI" },
      { key: "DevTools", desc: "開発支援" }
    ];
    known.forEach(m => {
      const modName = "MEC_" + m.key;
      MEC.modules[m.key] = !!window[modName];
      if (MEC.modules[m.key]) {
        console.log(`%c[M.E.C.] Loaded: ${modName} (${m.desc})`, "color:#7fffd4");
      }
    });
  }

  // ====== 安全な登録 ======
  if (!window.MEC) window.MEC = MEC;

  // ====== 起動時処理 ======
  const _Scene_Boot_start = Scene_Boot.prototype.start;
  Scene_Boot.prototype.start = function() {
    if (!_Scene_Boot_start._mec_init) {
      logBanner();
      detectModules();
      console.log("%c[M.E.C.] Initialization complete.", "color:#7fffd4");
      _Scene_Boot_start._mec_init = true;
    }
    _Scene_Boot_start.call(this);
  };

  // ====== デバッグキー (Ctrl+F9で概要再表示) ======
  const _updateScene = Scene_Map.prototype.update;
  Scene_Map.prototype.update = function() {
    _updateScene.call(this);
    if (Input.isPressed("control") && Input.isTriggered("f9")) {
      logBanner();
      detectModules();
      console.log("[M.E.C.] Runtime info:", JSON.stringify(MEC.modules, null, 2));
    }
  };

  console.log("%c[M.E.C.] Core module loaded.", "color:#7fffd4");
})();

/*:
 * @target MZ
 * @plugindesc 🧩 Minto Engine Core Optimizer v1.0.2 — 安全パッチ対応（scrollType of null修正）
 * @author MintoSoft
 * @help
 * -------------------------------------------------------
 * ⚙️ 概要
 * - M.E.C. Optimizer 安定版
 * - $dataMap / $gameMap 未初期化時の null 参照を防止
 * - メニュー開閉やマップ切り替え時の落下を修正
 * -------------------------------------------------------
 * 🧩 動作確認済み:
 * - MEC_Core.js v1.0.0
 * - MEC_ScriptCache.js v0.9β
 * -------------------------------------------------------
 */

(() => {
  console.log("%c[M.E.C.Opt] Optimizer v1.0.2 (Safe Patch)", "color: #00cc88;");

  // ======================================================
  // null安全化パッチ（scrollType of null 対策）
  // ======================================================
  const _Game_Map_isLoopHorizontal = Game_Map.prototype.isLoopHorizontal;
  Game_Map.prototype.isLoopHorizontal = function() {
    if (!$dataMap) return false;
    return _Game_Map_isLoopHorizontal.call(this);
  };

  const _Game_Map_isLoopVertical = Game_Map.prototype.isLoopVertical;
  Game_Map.prototype.isLoopVertical = function() {
    if (!$dataMap) return false;
    return _Game_Map_isLoopVertical.call(this);
  };

  // ======================================================
  // Optimizer Core
  // ======================================================
  const _Scene_Map_update = Scene_Map.prototype.update;
  Scene_Map.prototype.update = function() {
    // 🚧 nullガード：マップ読み込み中は更新スキップ
    if (!$gameMap || !$dataMap) return;
    _Scene_Map_update.call(this);
  };

  const _Spriteset_Map_update = Spriteset_Map.prototype.update;
  Spriteset_Map.prototype.update = function() {
    // 🚧 nullガード：描画中にマップが消えても安全
    if (!$gameMap || !$dataMap) return;
    _Spriteset_Map_update.call(this);
  };

  const _Game_Map_update = Game_Map.prototype.update;
  Game_Map.prototype.update = function(sceneActive) {
    if (!$dataMap) return; // null防止
    _Game_Map_update.call(this, sceneActive);
  };

  const _Game_Player_update = Game_Player.prototype.update;
  Game_Player.prototype.update = function(sceneActive) {
    if (!$gameMap || !$dataMap) return;
    _Game_Player_update.call(this, sceneActive);
  };

  // ======================================================
  // LazyMap ログ
  // ======================================================
  if (window.MEC && MEC.Core) {
    console.log("%c[M.E.C.Opt] Safe Patch applied successfully.", "color: #55ff77;");
  }
})();

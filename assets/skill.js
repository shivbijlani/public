(function(){
  "use strict";
  var REFERRAL_CODE = "KCP03E";
  var REFERRAL_LINK = ""; // No join link was supplied. Code only; never build a join URL from the code.
  var KEY = "muse-referral-choice";

  function copy(text, btn, label){
    var done = function(){ btn.textContent = "Copied"; setTimeout(function(){ btn.textContent = label; }, 1800); };
    if(navigator.clipboard) navigator.clipboard.writeText(text).then(done, function(){ btn.textContent = "Select the text to copy"; });
    else btn.textContent = "Select the text to copy";
  }

  // Fill the real page address into prompts, so they work on any host that serves this page.
  if(location.protocol.indexOf("http") === 0){
    var here = location.origin + location.pathname;
    document.querySelectorAll("[data-here]").forEach(function(el){ el.textContent = here; });
  }

  document.querySelectorAll("[data-copy-prompt]").forEach(function(btn){
    btn.hidden = false;
    btn.addEventListener("click", function(){
      var pre = document.getElementById(btn.getAttribute("data-copy-prompt"));
      copy(pre.textContent.trim(), btn, "Copy prompt");
    });
  });

  var ref = document.querySelector(".referral");
  if(ref){
    ref.querySelectorAll("[data-code]").forEach(function(el){ el.textContent = REFERRAL_CODE; });
    var c = ref.querySelector("[data-copy-code]");
    if(c){ c.hidden = false; c.addEventListener("click", function(){ copy(REFERRAL_CODE, c, "Copy code"); }); }
    var stored = null;
    try{ stored = localStorage.getItem(KEY); }catch(e){}
    var d = ref.querySelector("[data-dismiss]");
    if(d){
      d.hidden = false;
      var set = function(on){ ref.classList.toggle("collapsed", on); d.textContent = on ? "Show the referral steps" : "I already use Muse, hide this"; };
      set(stored === "existing");
      d.addEventListener("click", function(){
        var on = !ref.classList.contains("collapsed");
        set(on);
        try{ if(on) localStorage.setItem(KEY, "existing"); else localStorage.removeItem(KEY); }catch(e){}
      });
    }
  }
})();

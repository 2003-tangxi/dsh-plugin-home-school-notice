window.__ModuleLoader__.load({
  id: '@local/quick-notes',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const NS = 'quick-notes';
    const PANEL_ID = 'quick-notes';
    const FIELDS_KEY = 'dsh.quick-notes.form';

    // The panel addresses its own cells: the sidebar entry's id is the key the
    // `main` panel is dispatched with, which is how the entry opens this page.
    // The copy is the product: every notice sentence is a template here, so the
    // generator runs on this machine and never calls a model.
    const zh = {
      'panel': '家园共育通知文案助手',
      'title': '家园共育通知文案助手',
      'subtitle': '填好要点就能生成两种文案：「班级通知」可切换亲切版 / 正式版，落款和当天日期排在文末右侧；「孩子特殊情况」生成一条发给个别家长的说明消息，不带落款和日期。',
      'field.grade': '班级',
      'field.gradePlaceholder': '如：小二班',
      'field.topic': '通知主题',
      'field.topicPlaceholder': '如：亲子运动会',
      'field.time': '时间',
      'field.timePlaceholder': '如：11月28日 上午9:00',
      'field.place': '地点',
      'field.placePlaceholder': '如：幼儿园操场',
      'field.items': '需要家长配合的事项（每行一条）',
      'field.itemsPlaceholder': '如：\n给孩子穿运动鞋\n带好水壶和汗巾',
      'field.signer': '落款',
      'field.signerPlaceholder': '如：小二班全体老师',
      'tone.label': '文案风格',
      'tone.warm': '亲切版',
      'tone.formal': '正式版',
      'output.label': '生成结果',
      'output.placeholder': '填写班级和通知主题后，这里会生成通知文案。',
      'output.placeholderSituation': '填写孩子称呼和发生了什么后，这里会生成发给这位家长的消息。',
      'copy.action': '复制文案',
      'copy.copied': '已复制',
      'copy.failed': '请按 Ctrl+C 复制',
      'regen.action': '重新生成',
      'announce.regenerated': '已换一版文案',
      'save.saved': '已自动保存输入内容',
      'save.synced': '已同步其它标签页的修改',
      'save.failed': '无法写入本地存储，本次填写不会被保留',
      'announce.copied': '通知文案已复制',
      'announce.copyFailed': '无法访问剪贴板，已选中文案，请按 Ctrl+C 复制',
      'announce.cleared': '已清空表单',
      'announce.synced': '已同步其它标签页的修改',
      'announce.saveFailed': '本浏览器的本地存储不可用，填写内容不会被保存',
      'clear.action': '清空',
      'clear.confirm': '确认清空',
      'clear.cancel': '取消',
      'clear.hint': '清空后无法恢复。',
      'mode.label': '生成类型',
      'mode.notice': '班级通知',
      'mode.situation': '孩子特殊情况',
      'field.child': '孩子称呼',
      'field.childPlaceholder': '如：朵朵（小名，或「小二班朵朵」）',
      'field.event': '发生了什么（写成一两句完整的话）',
      'field.eventPlaceholder': '如：朵朵今天户外活动时不小心摔了一跤，膝盖擦破了一点皮。',
      'field.handling': '老师当时的处理（写成一两句完整的话）',
      'field.handlingPlaceholder': '如：当时就用生理盐水清洗了伤口，贴上创可贴，保健老师也看过了。',
      'field.status': '孩子现在的状态（写成一两句完整的话）',
      'field.statusPlaceholder': '如：现在朵朵情绪稳定，已经回去和小伙伴一起玩了。',
      'field.followUp': '需要家长配合或留意的事（写成一两句完整的话）',
      'field.followUpPlaceholder': '如：回家后麻烦您留意膝盖有没有红肿，有情况随时告诉我。',
      'situation.greeting': '{child}家长，您好～',
      'situation.greeting.2': '{child}家长，打扰您一下～',
      'situation.greeting.3': '{child}家长，您好呀～',
      'situation.opener': '今天在幼儿园有点小状况，想第一时间跟您说一下。',
      'situation.opener.2': '有件事想马上和您说说，怕您担心。',
      'situation.opener.3': '今天有个小情况，想及时跟您沟通一下。',
      'situation.care': '您别太担心，孩子在我们这儿，有什么情况随时联系我。',
      'situation.care.2': '有任何担心都可以随时找我，我们一起留意孩子。',
      'situation.care.3': '孩子回家后要是有哪里不舒服，随时告诉我，我们一起处理。',
      'situation.closing': '谢谢您的理解，辛苦您了！',
      'situation.closing.2': '给您添担心了，谢谢您的理解！',
      'situation.closing.3': '谢谢您的配合，辛苦您多留意一下孩子！',
      'warm.greeting': '{grade}的家长朋友们，大家好呀～',
      'warm.greeting.2': '亲爱的{grade}家长朋友们，你们好呀～',
      'warm.greeting.3': '{grade}的家长朋友们，你们好呀～',
      'warm.details': '我们想和小朋友们一起做一件开心的事——「{topic}」。\n{details}，特别期待爸爸妈妈和小朋友一起来。',
      'warm.details.2': '有一件开心的事想和大家分享——「{topic}」。\n{details}，盼着爸爸妈妈和小朋友一起来。',
      'warm.details.3': '这次想和小朋友们一起做——「{topic}」。\n{details}，欢迎爸爸妈妈来陪小朋友们。',
      'warm.noDetails': '想和大家说一件让小朋友们期待的事——「{topic}」。',
      'warm.time': '时间定在{value}',
      'warm.place': '地点在{value}',
      'warm.itemsLead': '想麻烦大家提前帮小朋友准备一下：',
      'warm.care': '如果有小朋友当天需要特别照顾，随时和老师说一声就好～',
      'warm.care.2': '哪个小朋友有特别的需要，提前和老师说一声呀～',
      'warm.care.3': '有需要特别照顾的小朋友，随时告诉老师就好～',
      'warm.closing': '谢谢大家的配合，我们在幼儿园等你们呀！',
      'warm.closing.2': '谢谢大家的支持，期待和你们在幼儿园见面！',
      'warm.closing.3': '辛苦大家啦，谢谢配合，我们幼儿园见！',
      'formal.title': '{grade}关于「{topic}」的通知',
      'formal.greeting': '各位家长：',
      'formal.detailsLead': '为做好「{topic}」相关工作，现将有关安排通知如下：',
      'formal.detailsLead.2': '「{topic}」的相关安排如下：',
      'formal.detailsLead.3': '现将「{topic}」的有关安排通知如下：',
      'formal.noDetails': '为做好「{topic}」相关工作，现将有关事项通知如下：',
      'formal.time': '时间：{value}',
      'formal.place': '地点：{value}',
      'formal.itemsLead': '请家长配合以下事项：',
      'formal.closing': '请家长按时参加，并配合班级做好相关准备。感谢各位家长一直以来的支持，期待与您相见。特此通知。',
      'formal.closing.2': '请家长按时参加，感谢各位家长的配合与支持。特此通知。',
      'formal.closing.3': '请家长知悉并按时参加，感谢您对班级工作的支持。特此通知。',
      'list.separator': '，',
      'sentence.end': '。',
      'sentence.join': '',
    };
    const en = {
      'panel': 'Home–school notice assistant',
      'title': 'Home–school notice assistant',
      'subtitle': 'Generate copy in two ways: Class notice writes the announcement in a friendly or a formal style, closed by the sign-off and today’s date on the right; Child situation writes a private message to one family, with no sign-off and no date.',
      'field.grade': 'Class',
      'field.gradePlaceholder': 'e.g. Sunflower class',
      'field.topic': 'Notice subject',
      'field.topicPlaceholder': 'e.g. Parent–child sports day',
      'field.time': 'Time',
      'field.timePlaceholder': 'e.g. 28 November, 9:00',
      'field.place': 'Place',
      'field.placePlaceholder': 'e.g. Kindergarten playground',
      'field.items': 'What parents need to prepare (one per line)',
      'field.itemsPlaceholder': 'e.g.\nSports shoes for your child\nA water bottle and a towel',
      'field.signer': 'Sign-off',
      'field.signerPlaceholder': 'e.g. The Sunflower class teachers',
      'tone.label': 'Writing style',
      'tone.warm': 'Friendly',
      'tone.formal': 'Formal',
      'output.label': 'Generated notice',
      'output.placeholder': 'Fill in the class and the notice subject, and the notice appears here.',
      'output.placeholderSituation': 'Fill in the child and what happened, and the message to that family appears here.',
      'copy.action': 'Copy notice',
      'copy.copied': 'Copied',
      'copy.failed': 'Press Ctrl+C to copy',
      'regen.action': 'Regenerate',
      'announce.regenerated': 'Regenerated with different wording',
      'save.saved': 'Your input is saved automatically',
      'save.synced': 'Updated from another tab',
      'save.failed': 'Local storage is unavailable, so this input will not be kept',
      'announce.copied': 'Notice copied',
      'announce.copyFailed': 'The clipboard is unavailable; the notice is selected, so press Ctrl+C to copy it',
      'announce.cleared': 'Form cleared',
      'announce.synced': 'Updated from another tab',
      'announce.saveFailed': 'Local storage is unavailable, so this input is not saved',
      'clear.action': 'Clear',
      'clear.confirm': 'Clear form',
      'clear.cancel': 'Cancel',
      'clear.hint': 'Clearing cannot be undone.',
      'mode.label': 'Message type',
      'mode.notice': 'Class notice',
      'mode.situation': 'Child situation',
      'field.child': 'Child',
      'field.childPlaceholder': 'e.g. Duoduo (or "Duoduo in Sunflower class")',
      'field.event': 'What happened (one or two full sentences)',
      'field.eventPlaceholder': 'e.g. Duoduo tripped during outdoor play today and grazed a knee.',
      'field.handling': 'What you did at the time (one or two full sentences)',
      'field.handlingPlaceholder': 'e.g. We cleaned the graze and put on a plaster, and the nurse checked it.',
      'field.status': 'How the child is now (one or two full sentences)',
      'field.statusPlaceholder': 'e.g. Duoduo is calm and back playing with the other children.',
      'field.followUp': 'What you would like the family to do (one or two full sentences)',
      'field.followUpPlaceholder': 'e.g. Please check the knee at home and tell me if it looks swollen.',
      'situation.greeting': 'Dear {child} family,',
      'situation.greeting.2': 'Hello {child} family,',
      'situation.greeting.3': 'Dear parents of {child},',
      'situation.opener': 'Something small happened at kindergarten today, and I wanted to tell you straight away.',
      'situation.opener.2': 'I wanted to let you know about something today, before you hear it from your child.',
      'situation.opener.3': 'There was a small situation today, and I would like to talk it through with you.',
      'situation.care': 'Please do not worry — your child is with us, and you can reach me any time.',
      'situation.care.2': 'If you are worried at all, please call or message me; we will keep an eye on your child together.',
      'situation.care.3': 'If your child seems uncomfortable at home, please tell me straight away and we will sort it out together.',
      'situation.closing': 'Thank you for understanding — I am sorry for the worry.',
      'situation.closing.2': 'Sorry to cause you worry, and thank you for understanding.',
      'situation.closing.3': 'Thank you for your help — please keep an eye on your child.',
      'warm.greeting': 'Dear {grade} families,',
      'warm.greeting.2': 'Hello {grade} families,',
      'warm.greeting.3': 'Dear parents and children of {grade},',
      'warm.details': 'We have something lovely planned for the children — "{topic}", {details}. We would love to see you and your child there.',
      'warm.details.2': 'There is something happy we would love to share — "{topic}", {details}. We are looking forward to seeing you and your child.',
      'warm.details.3': 'We are planning something the children will love — "{topic}", {details}. Do come and join us if you can.',
      'warm.noDetails': 'We have something lovely planned for the children — "{topic}".',
      'warm.time': 'on {value}',
      'warm.place': 'in {value}',
      'warm.itemsLead': 'A little help from you beforehand would mean a lot:',
      'warm.care': 'If your child needs anything special that day, just let us know.',
      'warm.care.2': 'If there is anything your child needs that day, just tell us in advance.',
      'warm.care.3': 'Let us know if your child needs any extra care that day — we are happy to help.',
      'warm.closing': 'Thank you so much — see you at kindergarten!',
      'warm.closing.2': 'Thank you for your support — we look forward to seeing you at kindergarten!',
      'warm.closing.3': 'Thanks so much for your help; see you at kindergarten!',
      'formal.title': 'Notice from {grade}: {topic}',
      'formal.greeting': 'Dear parents,',
      'formal.detailsLead': 'To prepare for "{topic}", the arrangements are as follows:',
      'formal.detailsLead.2': 'The arrangements for "{topic}" are as follows:',
      'formal.detailsLead.3': 'Please note the arrangements for "{topic}":',
      'formal.noDetails': 'To prepare for "{topic}", please note the following.',
      'formal.time': 'Time: {value}',
      'formal.place': 'Place: {value}',
      'formal.itemsLead': 'Please help with the following:',
      'formal.closing': 'Please attend on time and cooperate with the class preparations. Thank you for your continued support; we look forward to seeing you. This notice is hereby given.',
      'formal.closing.2': 'Please attend on time. Thank you for your cooperation and support. This notice is hereby given.',
      'formal.closing.3': 'Please note the above and attend on time. Thank you for supporting our class. This notice is hereby given.',
      'list.separator': ', ',
      'sentence.end': '.',
      'sentence.join': ' ',
    };

    // Geometry from the shipped Plugins and Schedules entry pages: the centered
    // 960px column, the 28px heading inset, the 20px/28px first-level title,
    // and the `data-platform` top clearance a macOS frame needs. Colours and
    // hover/focus treatments follow those pages' own recipes.
    const PAGE_CSS = `
.dsh-qn-page {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
  font-size: 14px;
  line-height: 1.6;
}
.dsh-qn-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  scrollbar-gutter: stable;
  --dsh-scrollbar-width: 9px;
  --dsh-scrollbar-thumb-border: 2px;
}
.dsh-qn-content {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  min-height: 100%;
  max-width: 960px;
  margin: 0 auto;
  padding: 0 clamp(24px, 4vw, 48px) 32px;
}
@media (max-width: 767px) {
  .dsh-qn-content { padding-inline: 20px; }
}
.dsh-qn-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 28px;
  margin-bottom: 6px;
}
/* Entry pages pad their leading content by the constant strip the macOS frame
   draws above every panel, so the title clears the traffic lights. */
[data-platform='darwin'] .dsh-qn-heading {
  padding-top: calc(28px + var(--dsh-frame-top-clearance, 0px));
}
.dsh-qn-heading h1 {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 100%;
  margin: 0;
  font-size: 20px;
  line-height: 28px;
  font-weight: 500;
}
.dsh-qn-subtitle {
  margin: 0 0 20px;
  max-width: 720px;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 1.6;
}
.dsh-qn-form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 16px;
  margin-bottom: 20px;
}
@media (max-width: 700px) {
  .dsh-qn-form { grid-template-columns: minmax(0, 1fr); }
}
.dsh-qn-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.dsh-qn-field[data-wide] { grid-column: 1 / -1; }
.dsh-qn-label { color: var(--dsw-alias-label-secondary); font-size: 12px; }
.dsh-qn-input {
  box-sizing: border-box;
  width: 100%;
  height: 34px;
  padding: 0 10px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
  color: inherit;
  font: inherit;
  font-size: 13px;
  outline: none;
  transition: border-color 0.15s;
}
.dsh-qn-input::placeholder { color: var(--dsw-alias-label-secondary); }
@media (hover: hover) {
  .dsh-qn-input:hover { border-color: var(--dsw-alias-border-l2); }
}
.dsh-qn-input:focus-visible {
  border-color: var(--dsw-alias-state-business-primary);
  outline: none;
}
textarea.dsh-qn-input {
  height: auto;
  min-height: 84px;
  padding: 8px 10px;
  line-height: 1.6;
  resize: vertical;
}
.dsh-qn-resultHead {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
}
.dsh-qn-tabs { display: flex; align-items: center; gap: 4px; }
/* The generation-type switch is a segmented control, deliberately heavier than
   the pill tabs that only change wording. */
.dsh-qn-modes {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  margin-bottom: 16px;
  padding: 3px;
  border-radius: 12px;
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-qn-modes .dsh-qn-tab[data-active='true'] {
  background: var(--dsw-alias-bg-base);
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l2);
}
.dsh-qn-resultLabel {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
.dsh-qn-tab {
  height: 28px;
  padding: 0 12px;
  border: 0;
  border-radius: 14px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  transition: background-color 0.15s;
}
@media (hover: hover) {
  .dsh-qn-tab:hover { background: var(--dsw-alias-interactive-bg-hover); }
}
.dsh-qn-tab[data-active='true'] {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.dsh-qn-output {
  box-sizing: border-box;
  flex: 1;
  width: 100%;
  min-height: 240px;
  padding: 14px 16px;
  overflow: auto;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1);
  color: inherit;
  font: inherit;
  line-height: 1.8;
  outline: none;
  transition: border-color 0.15s;
}
.dsh-qn-output:focus-visible {
  border-color: var(--dsw-alias-state-business-primary);
  outline: none;
}
.dsh-qn-body {
  margin: 0;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
/* The sign-off block closes the notice on the right, with the sending date
   under the signature: the way a printed notice ends. */
.dsh-qn-sign {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  margin-top: 18px;
  text-align: right;
}
.dsh-qn-empty {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
}
.dsh-qn-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 30px;
  margin-top: 10px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
.dsh-qn-saveState[data-state='failed'] { color: var(--dsw-alias-state-error-primary); }
.dsh-qn-actions { display: flex; align-items: center; gap: 8px; }
.dsh-qn-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  padding: 0 12px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: background-color 0.15s, border-color 0.15s;
}
@media (hover: hover) {
  .dsh-qn-button:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
    border-color: var(--dsw-alias-border-l2);
  }
}
.dsh-qn-button:disabled {
  color: var(--dsw-alias-state-idle-primary);
  cursor: default;
}
.dsh-qn-button[data-variant='danger'] {
  border-color: var(--dsw-alias-state-error-primary);
  color: var(--dsw-alias-state-error-primary);
}
@media (hover: hover) {
  .dsh-qn-button[data-variant='danger']:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover-danger);
    border-color: var(--dsw-alias-state-error-primary);
  }
}
/* The page's own ring, on the host's declaration: components own their offset,
   and controls that cue focus with a border opt out above. */
.dsh-qn-page :focus-visible {
  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}
.dsh-qn-confirm {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}
.dsh-qn-confirm-text { color: var(--dsw-alias-label-secondary); }
.dsh-qn-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
`;

    const FIELD_KEYS = [
      'grade', 'topic', 'time', 'place', 'items', 'signer',
      'child', 'event', 'handling', 'status', 'followUp',
    ];
    const EMPTY_FIELDS = {
      grade: '', topic: '', time: '', place: '', items: '', signer: '',
      child: '', event: '', handling: '', status: '', followUp: '',
    };

    // Three interchangeable wordings per style: Regenerate advances to the next
    // one, so the button changes the copy instead of re-rendering the same text.
    const WARM_GREETING = ['warm.greeting', 'warm.greeting.2', 'warm.greeting.3'];
    const WARM_DETAILS = ['warm.details', 'warm.details.2', 'warm.details.3'];
    const WARM_CARE = ['warm.care', 'warm.care.2', 'warm.care.3'];
    const WARM_CLOSING = ['warm.closing', 'warm.closing.2', 'warm.closing.3'];
    const FORMAL_DETAILS = ['formal.detailsLead', 'formal.detailsLead.2', 'formal.detailsLead.3'];
    const FORMAL_CLOSING = ['formal.closing', 'formal.closing.2', 'formal.closing.3'];
    const VARIANT_COUNT = WARM_GREETING.length;

    // The private message to one family when something happened at kindergarten:
    // it reports the fact, what the teacher did, how the child is now, and what
    // the family can watch for — then closes with the same sign-off and date.
    const SITUATION_GREETING = ['situation.greeting', 'situation.greeting.2', 'situation.greeting.3'];
    const SITUATION_OPENER = ['situation.opener', 'situation.opener.2', 'situation.opener.3'];
    const SITUATION_CARE = ['situation.care', 'situation.care.2', 'situation.care.3'];
    const SITUATION_CLOSING = ['situation.closing', 'situation.closing.2', 'situation.closing.3'];

    /**
     * Choose the wording for one variant index.
     * @param {string[]} keys - dictionary keys of one wording slot.
     * @param {number} index - the current variant.
     * @returns {string} the selected dictionary key.
     */
    function wording(keys, index) {
      return keys[((index % keys.length) + keys.length) % keys.length];
    }

    /** Trim one field value to a string, whatever the caller stored. */
    function text(value) {
      return typeof value === 'string' ? value.trim() : '';
    }

    /** Keep only known string fields, so stored or foreign JSON cannot leak into the form. */
    function sanitizeFields(input) {
      const next = { ...EMPTY_FIELDS };
      if (typeof input !== 'object' || input === null) return next;
      for (const key of FIELD_KEYS) {
        if (typeof input[key] === 'string') next[key] = input[key];
      }
      return next;
    }

    /** Read the stored form; a denied or broken storage read reports the failure. */
    function readFields() {
      try {
        const raw = window.localStorage.getItem(FIELDS_KEY);
        return { fields: raw === null ? { ...EMPTY_FIELDS } : sanitizeFields(JSON.parse(raw)), ok: true };
      } catch (error) {
        return { fields: { ...EMPTY_FIELDS }, ok: false };
      }
    }

    /**
     * Store the whole form.
     * @param {object} fields - every field value.
     * @returns {boolean} whether the browser accepted the write.
     */
    function writeFields(fields) {
      try {
        window.localStorage.setItem(FIELDS_KEY, JSON.stringify(fields));
        return true;
      } catch (error) {
        return false;
      }
    }

    /** Split the items field into bullet-free, numbered-free lines. */
    function parseItems(value) {
      return value.split(/\r?\n/)
        .map(line => line.replace(/^[\s\-*•·]+/, '').replace(/^\d+[.、)]\s*/, '').trim())
        .filter(Boolean)
        .slice(0, 10);
    }

    /**
     * Render one notice from the form.
     * @param {object} fields - the form values.
     * @param {string} tone - `warm` or `formal`.
     * @param {(key: string) => string} t - the dictionary-bound translator.
     * @param {number} variantIndex - which of the interchangeable wordings to use.
     * @param {string} sentDate - the date line that closes the notice.
     * @returns {{ body: string, tail: string[] }} the notice body and its closing lines.
     */
    function buildNotice(fields, tone, t, variantIndex, sentDate) {
      const grade = text(fields.grade);
      const topic = text(fields.topic);
      if (grade === '' || topic === '') return { body: '', tail: [] };
      const time = text(fields.time);
      const place = text(fields.place);
      const items = parseItems(fields.items);
      const signer = text(fields.signer);
      const separator = t('list.separator');
      const lines = [];

      if (tone === 'warm') {
        lines.push(t(wording(WARM_GREETING, variantIndex)).replace('{grade}', grade));
        lines.push('');
        const details = [
          time === '' ? '' : t('warm.time').replace('{value}', time),
          place === '' ? '' : t('warm.place').replace('{value}', place),
        ].filter(Boolean).join(separator);
        lines.push(details === ''
          ? t('warm.noDetails').replace('{topic}', topic)
          : t(wording(WARM_DETAILS, variantIndex)).replace('{topic}', topic).replace('{details}', details));
        if (items.length > 0) {
          lines.push('');
          lines.push(t('warm.itemsLead'));
          for (const item of items) lines.push('· ' + item);
        }
        lines.push('');
        lines.push(t(wording(WARM_CARE, variantIndex)));
        lines.push(t(wording(WARM_CLOSING, variantIndex)));
        return { body: lines.join('\n'), tail: signatureTail(signer, sentDate) };
      }

      lines.push(t('formal.title').replace('{grade}', grade).replace('{topic}', topic));
      lines.push('');
      lines.push(t('formal.greeting'));
      lines.push('');
      const details = [
        time === '' ? '' : t('formal.time').replace('{value}', time),
        place === '' ? '' : t('formal.place').replace('{value}', place),
      ].filter(Boolean);
      if (details.length > 0) {
        lines.push(t(wording(FORMAL_DETAILS, variantIndex)).replace('{topic}', topic));
        for (const detail of details) lines.push(detail + t('sentence.end'));
      } else {
        lines.push(t('formal.noDetails').replace('{topic}', topic));
      }
      if (items.length > 0) {
        lines.push('');
        lines.push(t('formal.itemsLead'));
        items.forEach((item, index) => lines.push((index + 1) + '. ' + item));
      }
      lines.push('');
      lines.push(t(wording(FORMAL_CLOSING, variantIndex)));
      return { body: lines.join('\n'), tail: signatureTail(signer, sentDate) };
    }

    /**
     * Make one teacher-written field a clean sentence: trim it and add the
     * sentence stop the locale uses only when the teacher omitted one.
     * @param {string} value - what the teacher typed.
     * @param {string} stop - the locale's full stop.
     * @returns {string} the sentence, or an empty string for an empty field.
     */
    function sentence(value, stop) {
      const trimmed = text(value);
      if (trimmed === '') return '';
      return /[。！？.!?…]$/.test(trimmed) ? trimmed : trimmed + stop;
    }

    /**
     * Render the private message sent to one family about a special situation.
     * The message carries no sign-off and no date: it is a chat message the
     * teacher sends from their own account, and the templates only connect the
     * complete sentences the teacher wrote.
     * @param {object} fields - the form values.
     * @param {(key: string) => string} t - the dictionary-bound translator.
     * @param {number} variantIndex - which of the interchangeable wordings to use.
     * @returns {{ body: string, tail: string[] }} the message body and no closing lines.
     */
    function buildSituation(fields, t, variantIndex) {
      const child = text(fields.child);
      const event = text(fields.event);
      if (child === '' || event === '') return { body: '', tail: [] };
      const join = t('sentence.join');
      const stop = t('sentence.end');
      const facts = [
        sentence(fields.event, stop),
        sentence(fields.handling, stop),
        sentence(fields.status, stop),
      ].filter(Boolean).join(join);
      const paragraphs = [
        t(wording(SITUATION_GREETING, variantIndex)).replace('{child}', child),
        t(wording(SITUATION_OPENER, variantIndex)),
      ];
      if (facts !== '') paragraphs.push(facts);
      const followUp = sentence(fields.followUp, stop);
      if (followUp !== '') paragraphs.push(followUp);
      paragraphs.push(
        t(wording(SITUATION_CARE, variantIndex)) + join + t(wording(SITUATION_CLOSING, variantIndex)),
      );
      return { body: paragraphs.filter(Boolean).join('\n\n'), tail: [] };
    }

    /**
     * Render the sidebar glyph at the edge the sidebar asks for. The sidebar
     * owns the button, its label and its selected state, so the glyph is
     * decorative and inherits the row's color.
     * @param {{ size?: number }} props - the requested square edge in pixels.
     * @returns the icon element.
     */
    function NotesIcon(props) {
      const size = typeof props.size === 'number' && props.size > 0 ? props.size : 16;
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 36 36',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 3,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': true,
          focusable: false,
          style: { display: 'block' },
        },
        h('path', { d: 'M10 5h10l7 7v19a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z' }),
        h('path', { d: 'M20 5v7h7' }),
        h('path', { d: 'M14 19h8' }),
        h('path', { d: 'M14 25h6' }),
      );
    }

    // The dictionary-bound translator, captured at activation. The slot
    // machinery also hands the entry a reactive `t` because the registration
    // names this namespace; the bound one is the fallback for a page that
    // renders before that seat is projected.
    let translate = (key) => key;

    // The active locale id, mirrored for date formatting: `t` carries the copy,
    // but a formatted date needs the locale tag itself.
    let currentLocale = 'zh';

    /**
     * Format a date the way the active locale writes it.
     * @param {Date} date - the date to format.
     * @param {string} locale - the active locale id.
     * @returns {string} e.g. 2026年11月26日 or 26 November 2026.
     */
    function formatDate(date, locale) {
      const tag = typeof locale === 'string' && locale.toLowerCase().indexOf('zh') === 0 ? 'zh-CN' : 'en-GB';
      try {
        return new Intl.DateTimeFormat(tag, { year: 'numeric', month: 'long', day: 'numeric' }).format(date);
      } catch (error) {
        return date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate();
      }
    }

    /** Build the closing lines: the sign-off, then the date the notice is sent. */
    function signatureTail(signer, sentDate) {
      const tail = [];
      if (signer !== '') tail.push(signer);
      if (sentDate !== '') tail.push(sentDate);
      return tail;
    }

    /**
     * Render the notice assistant: a form, one notice in the chosen style, and a copy action.
     * @param {object} props - composed slot props; `t` is the panel's locale seat.
     * @returns the panel element tree.
     */
    function NoticePage(props) {
      const t = props.t || translate;
      const initial = React.useState(readFields)[0];
      const [fields, setFields] = React.useState(initial.fields);
      const [tone, setTone] = React.useState('warm');
      const [mode, setMode] = React.useState('notice');
      const [saveState, setSaveState] = React.useState(initial.ok ? 'idle' : 'failed');
      const [copyState, setCopyState] = React.useState('idle');
      const [variant, setVariant] = React.useState(0);
      const [announce, setAnnounce] = React.useState('');
      const [confirming, setConfirming] = React.useState(false);
      const clearHintId = React.useId();
      const outputRef = React.useRef(null);
      const clearRef = React.useRef(null);
      const cancelRef = React.useRef(null);
      const restoreFocus = React.useRef(false);
      const copyTimer = React.useRef(null);

      // The clear confirmation replaces the focused Clear button, so focus
      // moves into it on open and returns to Clear when it closes.
      React.useEffect(() => {
        if (confirming) {
          restoreFocus.current = true;
          if (cancelRef.current) cancelRef.current.focus();
          return;
        }
        if (restoreFocus.current) {
          restoreFocus.current = false;
          if (clearRef.current) clearRef.current.focus();
        }
      }, [confirming]);

      // A stored-but-unreadable form is announced once, because the static
      // status line alone would leave a screen-reader user unaware.
      React.useEffect(() => {
        if (!initial.ok) setAnnounce(translate('announce.saveFailed'));
      }, [initial.ok]);

      // Another tab writing the same form updates this page, so two open
      // windows converge instead of silently overwriting each other.
      React.useEffect(() => {
        const onStorage = (event) => {
          if (event.key !== FIELDS_KEY) return;
          let next = { ...EMPTY_FIELDS };
          if (event.newValue !== null) {
            try {
              next = sanitizeFields(JSON.parse(event.newValue));
            } catch (error) {
              return;
            }
          }
          setFields(next);
          setSaveState('synced');
          setAnnounce(translate('announce.synced'));
        };
        window.addEventListener('storage', onStorage);
        return () => {
          window.removeEventListener('storage', onStorage);
        };
      }, []);

      // The copy chip is a short-lived confirmation; its timer must not outlive the page.
      React.useEffect(() => () => {
        if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
      }, []);

      const sentDate = formatDate(new Date(), currentLocale);
      const result = mode === 'situation'
        ? buildSituation(fields, t, variant)
        : buildNotice(fields, tone, t, variant, sentDate);
      const messageText = result.body === ''
        ? ''
        : result.tail.length > 0 ? result.body + '\n\n' + result.tail.join('\n') : result.body;
      const ready = mode === 'situation'
        ? text(fields.child) !== '' && text(fields.event) !== ''
        : text(fields.grade) !== '' && text(fields.topic) !== '';
      const saveText = saveState === 'failed' ? t('save.failed')
        : saveState === 'synced' ? t('save.synced')
          : saveState === 'saved' ? t('save.saved')
            : '';
      const copyText = copyState === 'copied' ? t('copy.copied')
        : copyState === 'failed' ? t('copy.failed')
          : t('copy.action');

      const update = (key, value) => {
        const next = { ...fields, [key]: value };
        setFields(next);
        const stored = writeFields(next);
        setSaveState(stored ? 'saved' : 'failed');
        if (!stored) setAnnounce(t('announce.saveFailed'));
      };

      const clearForm = () => {
        const next = { ...EMPTY_FIELDS };
        setFields(next);
        setCopyState('idle');
        const stored = writeFields(next);
        setSaveState(stored ? 'idle' : 'failed');
        setConfirming(false);
        setAnnounce(stored ? t('announce.cleared') : t('announce.saveFailed'));
      };

      // The rendered notice is not a text field, so a refused clipboard selects
      // its text with a Range and leaves Ctrl+C to the user.
      const selectOutput = () => {
        const node = outputRef.current;
        if (node === null || typeof document.createRange !== 'function') return;
        const selection = typeof window.getSelection === 'function' ? window.getSelection() : null;
        if (selection === null) return;
        const range = document.createRange();
        range.selectNodeContents(node);
        selection.removeAllRanges();
        selection.addRange(range);
        if (typeof node.focus === 'function') node.focus();
      };

      const copyNotice = async () => {
        try {
          if (typeof navigator === 'undefined' || !navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
            throw new Error('clipboard unavailable');
          }
          await navigator.clipboard.writeText(messageText);
          setCopyState('copied');
          setAnnounce(t('announce.copied'));
        } catch (error) {
          setCopyState('failed');
          setAnnounce(t('announce.copyFailed'));
          // Select the notice so the user's own copy shortcut has a target.
          selectOutput();
        }
        if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
        copyTimer.current = window.setTimeout(() => {
          setCopyState('idle');
        }, 2500);
      };

      const field = (key, labelKey, placeholderKey, maxLength) => h(
        'label',
        { key, className: 'dsh-qn-field' },
        h('span', { className: 'dsh-qn-label' }, t(labelKey)),
        h('input', {
          className: 'dsh-qn-input',
          type: 'text',
          value: fields[key],
          maxLength,
          placeholder: t(placeholderKey),
          onChange: (event) => { update(key, event.target.value); },
        }),
      );

      const area = (key, labelKey, placeholderKey, maxLength) => h(
        'label',
        { key, className: 'dsh-qn-field', 'data-wide': 'true' },
        h('span', { className: 'dsh-qn-label' }, t(labelKey)),
        h('textarea', {
          className: 'dsh-qn-input',
          value: fields[key],
          maxLength,
          placeholder: t(placeholderKey),
          onChange: (event) => { update(key, event.target.value); },
        }),
      );

      return h(
        'section',
        { className: 'dsh-qn-page', 'aria-label': t('title'), 'data-testid': 'quick-notes-page' },
        // The page carries its own stylesheet, so unmounting the panel removes
        // it: a bundle client half has no stylesheet helper, and this keeps the
        // rules scoped to the page's lifetime instead of the document's.
        h('style', { key: 'quick-notes-styles' }, PAGE_CSS),
        h('span', { className: 'dsh-qn-sr', role: 'status', 'aria-live': 'polite' }, announce),
        h(
          'div',
          { className: 'dsh-qn-scroll' },
          h(
            'div',
            { className: 'dsh-qn-content' },
            h(
              'div',
              { className: 'dsh-qn-heading' },
              h('h1', null, t('title')),
              confirming
                ? h(
                    'div',
                    {
                      className: 'dsh-qn-confirm',
                      role: 'group',
                      'aria-describedby': clearHintId,
                      onKeyDown: (event) => {
                        if (event.key !== 'Escape') return;
                        event.preventDefault();
                        event.stopPropagation();
                        setConfirming(false);
                      },
                    },
                    h('span', { className: 'dsh-qn-confirm-text', id: clearHintId }, t('clear.hint')),
                    h(
                      'button',
                      {
                        ref: cancelRef,
                        type: 'button',
                        className: 'dsh-qn-button',
                        onClick: () => { setConfirming(false); },
                      },
                      t('clear.cancel'),
                    ),
                    h('button', { type: 'button', className: 'dsh-qn-button', 'data-variant': 'danger', onClick: clearForm }, t('clear.confirm')),
                  )
                : h(
                    'div',
                    { className: 'dsh-qn-actions' },
                    h(
                      'button',
                      {
                        ref: clearRef,
                        type: 'button',
                        className: 'dsh-qn-button',
                        disabled: FIELD_KEYS.every(key => fields[key] === ''),
                        onClick: () => { setConfirming(true); },
                      },
                      t('clear.action'),
                    ),
                  ),
            ),
            h('p', { className: 'dsh-qn-subtitle' }, t('subtitle')),
            h(
              'div',
              { className: 'dsh-qn-modes', role: 'group', 'aria-label': t('mode.label') },
              [['notice', 'mode.notice'], ['situation', 'mode.situation']].map(([value, labelKey]) => h(
                'button',
                {
                  key: value,
                  type: 'button',
                  className: 'dsh-qn-tab',
                  'aria-pressed': mode === value,
                  'data-active': mode === value ? 'true' : 'false',
                  onClick: () => {
                    setMode(value);
                    setCopyState('idle');
                  },
                },
                t(labelKey),
              )),
            ),
            h(
              'div',
              { className: 'dsh-qn-form' },
              mode === 'situation'
                ? [
                    field('child', 'field.child', 'field.childPlaceholder', 40),
                    field('status', 'field.status', 'field.statusPlaceholder', 80),
                    area('event', 'field.event', 'field.eventPlaceholder', 400),
                    area('handling', 'field.handling', 'field.handlingPlaceholder', 400),
                    field('followUp', 'field.followUp', 'field.followUpPlaceholder', 200),
                  ]
                : [
                    field('grade', 'field.grade', 'field.gradePlaceholder', 40),
                    field('topic', 'field.topic', 'field.topicPlaceholder', 60),
                    field('time', 'field.time', 'field.timePlaceholder', 60),
                    field('place', 'field.place', 'field.placePlaceholder', 60),
                    h(
                      'label',
                      { key: 'items', className: 'dsh-qn-field', 'data-wide': 'true' },
                      h('span', { className: 'dsh-qn-label' }, t('field.items')),
                      h('textarea', {
                        className: 'dsh-qn-input',
                        value: fields.items,
                        maxLength: 2000,
                        placeholder: t('field.itemsPlaceholder'),
                        onChange: (event) => { update('items', event.target.value); },
                      }),
                    ),
                    // The sign-off belongs to a class notice; the private message
                    // is sent from the teacher's own account and ends with the
                    // closing courtesy instead.
                    h(
                      'label',
                      { key: 'signer', className: 'dsh-qn-field', 'data-wide': 'true' },
                      h('span', { className: 'dsh-qn-label' }, t('field.signer')),
                      h('input', {
                        className: 'dsh-qn-input',
                        type: 'text',
                        value: fields.signer,
                        maxLength: 40,
                        placeholder: t('field.signerPlaceholder'),
                        onChange: (event) => { update('signer', event.target.value); },
                      }),
                    ),
                  ],
            ),
            h(
              'div',
              { className: 'dsh-qn-resultHead' },
              mode === 'situation'
                ? h('div', { key: 'situation-label', className: 'dsh-qn-resultLabel' }, t('mode.situation'))
                : h(
                    'div',
                    { className: 'dsh-qn-tabs', role: 'group', 'aria-label': t('tone.label') },
                    [['warm', 'tone.warm'], ['formal', 'tone.formal']].map(([value, labelKey]) => h(
                      'button',
                      {
                        key: value,
                        type: 'button',
                        className: 'dsh-qn-tab',
                        'aria-pressed': tone === value,
                        'data-active': tone === value ? 'true' : 'false',
                        onClick: () => { setTone(value); },
                      },
                      t(labelKey),
                    )),
                  ),
              h(
                'div',
                { className: 'dsh-qn-actions' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsh-qn-button',
                    disabled: !ready,
                    onClick: () => {
                      setVariant(current => (current + 1) % VARIANT_COUNT);
                      setCopyState('idle');
                      setAnnounce(t('announce.regenerated'));
                    },
                  },
                  t('regen.action'),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsh-qn-button',
                    disabled: !ready,
                    onClick: () => { void copyNotice(); },
                  },
                  copyText,
                ),
              ),
            ),
            h(
              'div',
              {
                ref: outputRef,
                className: 'dsh-qn-output',
                role: 'group',
                'aria-label': t('output.label'),
                tabIndex: 0,
                lang: currentLocale,
              },
              result.body === ''
                ? h('p', { className: 'dsh-qn-empty' }, t(mode === 'situation' ? 'output.placeholderSituation' : 'output.placeholder'))
                : [
                    h('p', { key: 'body', className: 'dsh-qn-body' }, result.body),
                    result.tail.length > 0
                      ? h(
                          'div',
                          { key: 'sign', className: 'dsh-qn-sign' },
                          result.tail.map((line, index) => h('span', { key: index }, line)),
                        )
                      : null,
                  ],
            ),
            h(
              'div',
              { className: 'dsh-qn-footer' },
              h('span', { className: 'dsh-qn-saveState', 'data-state': saveState === 'failed' ? 'failed' : 'idle' }, saveText),
            ),
          ),
        ),
      );
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'quick-notes: dictionaries');
        const t = ctx.locale.bind(NS);
        translate = t;
        // The closing date follows the active locale, so mirror the locale
        // service; the date is formatted at render time from this value.
        ctx.effect(() => {
          const sync = () => {
            currentLocale = ctx.locale.getSnapshot().active;
          };
          sync();
          return ctx.locale.subscribe(sync);
        }, 'quick-notes: locale mirror');
        // `inject` waits for each slot declaration, so activation order against
        // ui-layout and ui-sidebar does not matter.
        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: PANEL_ID,
          locale: NS,
        }, NoticePage));
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: 20,
          locale: NS,
          label: () => t('panel'),
        }, NotesIcon));
      },
    };
  },
});
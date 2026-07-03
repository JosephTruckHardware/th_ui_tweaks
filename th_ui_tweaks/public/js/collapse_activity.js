// const original_trigger = frappe.ui.form.ScriptManager.prototype.trigger;

// frappe.ui.form.ScriptManager.prototype.trigger = function(event_name, doctype, name) {
//     const result = original_trigger.apply(this, arguments);

//     if (event_name === 'timeline_refresh') {
//         const frm = this.frm;
        
//         // 1. Ensure the form is valid, loaded, and has not yet been processed in this session
//         if (frm && frm.timeline && frm.timeline.wrapper && !frm._timeline_initially_cleared) {
//             const $checkbox = frm.timeline.wrapper.find('.show-all-activity input[type="checkbox"]');
            
//             if ($checkbox.length && $checkbox.prop('checked')) {
//                 $checkbox.click();
//             }
            
//             // 2. Set a flag on the active form so it never forces a flip during saves or updates
//             frm._timeline_initially_cleared = true;
//         }
//     }

//     return result;
// };
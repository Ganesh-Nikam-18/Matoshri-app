// Copyright (c) 2025, Ganesh Nikam and contributors
// For license information, please see license.txt

frappe.ui.form.on("Customer Service Entry", {
    refresh(frm) {
        frm.set_query("service_name", () => {
            return {
                filters: {
                    service_type: frm.doc.service_type || ""
                }
            };
        });
    },

    service_type(frm) {
        frm.set_value("service_name", ""); // clear previous selection
        frm.set_query("service_name", () => {
            return {
                filters: {
                    service_type: frm.doc.service_type || ""
                }
            };
        });
        if (frm.doc.service_type === "Vehicle Service") {
            frm.set_df_property("license_plate", "reqd", 1);
        } else {
            frm.set_df_property("license_plate", "reqd", 0);
        }
    },
    advance_amount(frm) {
        const total = frm.doc.total_amount || 0;
        const advance = frm.doc.advance_amount || 0;
        frm.set_value('pending_amount', total - advance);
    }
});


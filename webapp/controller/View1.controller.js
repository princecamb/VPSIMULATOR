sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "sap/ui/core/format/DateFormat",
    "sap/m/MessageToast"

], (Controller, JSONModel, MessageBox, DateFormat, MessageToast) => {
    "use strict";

    return Controller.extend("vpsimulator.controller.View1", {
        onInit() {
            this.getView().setModel(new JSONModel({}), "simModel");
        },

        onFetchUserData() {
            debugger
            const PsNumber = this.getView().byId("userIdInput").getValue();
            const oView = this.getView();
            if (!PsNumber) {
                MessageToast.show("Please enter a PS number");
                return;
            }
            debugger
            const url = `odata/v2/User?$filter=userId eq '${PsNumber}'&$select=userId,displayName,empInfo/jobInfoNav/employmentNav/startDate,empInfo/jobInfoNav/company,empInfo/jobInfoNav/payGrade,bonusTarget&$expand=empInfo/personNav/personalInfoNav,empInfo/personNav,empInfo,empInfo/jobInfoNav/employmentNav,empInfo/jobInfoNav&$format=json`;
            const sUrl = this._getExternalServiceRuntimeBaseURL() + url;
            debugger
            $.ajax({
                url: sUrl,
                method: "GET",
                success: (oData) => {
                    if (oData.d?.results?.length > 0) {
                        const fullRecord = oData.d.results[0];
                        const sStartDate = fullRecord.empInfo.jobInfoNav.results[0].employmentNav.startDate;
                        const sFormattedDate = sStartDate ? this._formatDate(sStartDate) : "";
                        debugger
                        const oFormattedData = {
                            firstName: fullRecord.displayName,
                            payGrade: fullRecord.empInfo.jobInfoNav.results[0].payGrade,
                            company: fullRecord.empInfo.jobInfoNav.results[0].company,
                            startDate: sFormattedDate,
                            bonusTarget: fullRecord.bonusTarget
                        };
                        oView.getModel("simModel").setData(oFormattedData);
                        MessageToast.show("Data fetched and model set successfully.");

                    } else {
                        oView.getModel("simModel").setData({});
                        MessageToast.show("No employee found for User ID: " + PsNumber);
                    }
                },
                error: (oError) => {
                    this._handleError(oError);
                }
            });
        },
        _formatDate(sStartDate) {
            const iTimestamp = parseInt(sStartDate.substr(6));
            const oDate = new Date(iTimestamp);
            const oDateFormat = DateFormat.getDateInstance({ pattern: "dd.MM.yyyy" });
            return oDateFormat.format(oDate);
        },

        _handleError(oError) {
            const sStatus = oError.status;
            const sStatusText = oError.statusText;
            const sResponseText = oError.responseText;

            console.error("--- AJAX Request Failed ---", {
                StatusCode: sStatus,
                StatusText: sStatusText,
                ResponseText: sResponseText,



                FullErrorObject: oError
            });

            let sUserMessage = `Failed to fetch data. Status: ${sStatus} (${sStatusText})`;
            try {
                const oErrorPayload = JSON.parse(sResponseText);
                if (oErrorPayload.error?.message?.value) {
                    sUserMessage += `\n\nDetails: ${oErrorPayload.error.message.value}`;
                }
            } catch (e) { }

            MessageBox.error(sUserMessage, { details: sResponseText });
        },
        _getExternalServiceRuntimeBaseURL() {
            const oComponent = sap.ui.core.Component.getOwnerComponentFor(this.getView());
            if (oComponent) {
                debugger
                return this.getOwnerComponent().getManifestObject()._oBaseUri._string;
            }
            debugger
            console.error("Component could not be found.");
            return "";
        }
    });
});

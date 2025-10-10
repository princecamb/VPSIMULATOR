// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/ui/model/json/JSONModel",
//     "sap/m/MessageBox",
//     "sap/ui/core/format/DateFormat",
//     "sap/m/MessageToast"
// ], (Controller, JSONModel, MessageBox, DateFormat, MessageToast) => {
//     "use strict";

//     return Controller.extend("vpsimulator.controller.View1", {
//         onInit() {
//             debugger
//             this.getView().setModel(new JSONModel({
//                 employeeInfo: {},
//                 assignments: []
//             }), "simModel");
//             this.getView().byId("detailsPage").addStyleClass("sapUiContentPadding");
//         },

//         onFetchUserData() {
//             debugger
//             const PsNumber = this.getView().byId("userIdInput").getValue();
//             debugger
//             const oView = this.getView();
//             if (!PsNumber) {
//                 MessageToast.show("Please enter an Employee ID");
//                 return;
//             }
//             debugger
//             oView.getModel("simModel").setData({ employeeInfo: {}, assignments: [] });
//             oView.setBusy(true);

//             const sBaseUrl = this._getExternalServiceRuntimeBaseURL();

//             const userRequest = $.ajax({
//                 url: sBaseUrl + `odata/v2/User?$filter=userId eq '${PsNumber}'&$select=userId,displayName,empInfo/jobInfoNav/employmentNav/startDate,empInfo/jobInfoNav/company,empInfo/jobInfoNav/payGrade,bonusTarget&$expand=empInfo/personNav,empInfo/jobInfoNav/employmentNav,empInfo/jobInfoNav&$format=json`,
//                 method: "GET"
//             });

//             const assignmentRequest = $.ajax({
//                 url: sBaseUrl + `odata/v2/cust_Assignmentdata?$filter=externalCode eq '${PsNumber}'&fromDate=2021-01-01&toDate=2040-01-30&$expand=cust_bonusplan&$format=json`,
//                 method: "GET"
//             });

//             jQuery.when(userRequest, assignmentRequest).done((userData, assignmentData) => {
//                 const finalModelData = { employeeInfo: {}, assignments: [] };

//                 const oUserData = userData[0];
//                 if (oUserData.d?.results?.length > 0) {
//                     const fullRecord = oUserData.d.results[0];
//                     const sStartDate = fullRecord.empInfo.jobInfoNav.results[0].employmentNav.startDate;
//                     finalModelData.employeeInfo = {
//                         firstName: fullRecord.displayName,
//                         payGrade: fullRecord.empInfo.jobInfoNav.results[0].payGrade,
//                         company: fullRecord.empInfo.jobInfoNav.results[0].company,
//                         startDate: sStartDate ? this._formatDate(sStartDate) : "",
//                         bonusTarget: fullRecord.bonusTarget
//                     };
//                 }

//                 const oAssignmentData = assignmentData[0];
//                 if (oAssignmentData.d?.results?.length > 0) {
//                     finalModelData.assignments = oAssignmentData.d.results.map(assignment => {
//                         // Directly assign cust_bonusplan as object
//                         let bonusPlan = assignment.cust_bonusplan || {};

//                         return {
//                             userId: assignment.externalCode,
//                             firstName: assignment.cust_Firstname,
//                             lastName: assignment.cust_lastname,
//                             bonusPlanName: assignment.cust_Bonusplanname,
//                             proration: assignment.cust_proration,
//                             startDate: this._formatDate(assignment.cust_Startdate),
//                             endDate: this._formatDate(assignment.cust_enddate),
//                             jobGrade: assignment.cust_jobgrade,
//                             country: assignment.cust_country,
//                             title: assignment.cust_title,
//                             currencyCode: assignment.cust_currencycode,
//                             basis: assignment.cust_basis,
//                             businessUnitName: assignment.cust_Businessunitname,
//                             deliveryUnitName: assignment.cust_Deliveryunitname,
//                             bonusPlanData: {
//                                 companyEbit: bonusPlan.cust_companyebit,
//                                 invoicedRevenue: bonusPlan.cust_invoicerevenue,
//                                 contributionMargin: bonusPlan.cust_contributionmargin,
//                                 employeeEngagement: bonusPlan.cust_employeengagement,
//                                 voluntaryAttrition: bonusPlan.cust_voluntaryattrition,
//                                 cSat: bonusPlan.cust_C_SAT,
//                                 nps: bonusPlan.cust_NPS,
//                                 coverage: bonusPlan.cust_Coverage,
//                                 buildTechQuotient: bonusPlan.cust_buildtech,
//                                 wip: bonusPlan.cust_wip,
//                                 offshoreInvoicedRevenue: bonusPlan.cust_offshoreinvoice
//                             },
//                             payoutTable: [
//                                 { achievement: "", payout: "90%", total: "€ 10,000" },
//                                 { achievement: "", payout: "110%", total: "€ 15,000" }
//                             ]
//                         };
//                     });
//                 }

//                 oView.getModel("simModel").setData(finalModelData);
//                 MessageToast.show(`Data fetched. Found ${finalModelData.assignments.length} assignment(s).`);

//             }).fail((jqXHR, textStatus, errorThrown) => {
//                 this._handleError(jqXHR);
//             }).always(() => {
//                 oView.setBusy(false);
//             });
//         },

//         _formatDate(sDate) {
//             if (!sDate || !sDate.includes("Date")) { return ""; }
//             const iTimestamp = parseInt(sDate.substr(6));
//             const oDate = new Date(iTimestamp);
//             return DateFormat.getDateInstance({ pattern: "dd.MM.yyyy" }).format(oDate);
//         },

//        _getExternalServiceRuntimeBaseURL() {
//             const oComponent = this.getOwnerComponent();
//             debugger
//             if (oComponent) {
//                 return oComponent.getManifestObject()._oBaseUri._string;
//             }
//             console.error("Component could not be found.");
//             return "";
//         },

//         _handleError(oError) {
//             const sStatus = oError.status;
//             const sStatusText = oError.statusText;
//             MessageBox.error(`Failed to fetch data. Status: ${sStatus} (${sStatusText})`, {
//                 details: oError.responseText
//             });
//         }
//     });
// });




///Easy for understanding

sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "sap/ui/core/format/DateFormat",
    "sap/m/MessageToast",

], (Controller, JSONModel, MessageBox, DateFormat, MessageToast) => {
    "use strict";

    return Controller.extend("vpsimulator.controller.View1", {
        onInit() {
            debugger
            this.getView().setModel(new JSONModel({
                employeeInfo: {},
                assignments: []
            }), "simModel");
            this.getView().byId("detailsPage").addStyleClass("sapUiContentPadding");
        },
        onAchievementChange(oEvent) {
            debugger
            const oInput = oEvent.getSource();
            debugger
            const sValue = oInput.getValue();
            const fAchievement = parseFloat(sValue);
            debugger
            if (isNaN(fAchievement)) {
                this._updatePayoutForInput(oInput, "");
                debugger
                return;
            }
            debugger
            const points = [
                { ach: 90, payout: 0 },
                { ach: 90, payout: 70 },
                { ach: 100, payout: 100 },
                { ach: 105, payout: 115 }
            ];

            const payout = this._calculateInterpolatedPayout(fAchievement, points);
            debugger
            this._updatePayoutForInput(oInput, payout.toFixed(2));
        },
//udate rows in a table
        // _updatePayoutForInput(oInput, sPayout) {
        //     const oRow = oInput.getParent();
        //     debugger
        //     if (!oRow) return;
        //     const aCells = oRow.getCells();
        //     debugger
        //     if (aCells.length > 1 && aCells[1].isA("sap.m.Text")) {
        //         aCells[1].setText(sPayout);
        //     }
        // },


        _updatePayoutForInput(oInput, sPayoutPercent) {
            const oRow = oInput.getParent();
            if (!oRow) return;

            const aCells = oRow.getCells();
            const oPayoutText = aCells[1];
            debugger
            const oTotalPayoutText = aCells[2];

            // 1. Update the 'Payout %' column
            if (oPayoutText.isA("sap.m.Text")) {
                debugger
                oPayoutText.setText(sPayoutPercent);
            }

            // 2. Calculate and Update the 'Total Payout' column
            const fPayout = parseFloat(sPayoutPercent) || 0;
            
            // Get the corresponding amount field from the custom data attached in the XML
            const sAmountFieldKey = oInput.data("amountField");
            if (!sAmountFieldKey) {
                oTotalPayoutText.setText("0.00");
                return;
            }

            const oModel = this.getView().getModel("simModel");
            // Assuming data is for the first assignment
            debugger
            const sAmountPath = `/assignments/0/bonusPlanData/${sAmountFieldKey}`;
            debugger
            const fAmount = parseFloat(oModel.getProperty(sAmountPath)) || 0;

            // Calculate Total Payout: (Amount * Payout %) / 100
            const fTotalPayout = (fAmount * fPayout) / 100;
debugger
            if (oTotalPayoutText.isA("sap.m.Text")) {
                debugger
                // Format to 2 decimal places
                oTotalPayoutText.setText(fTotalPayout.toFixed(2));
            }
        },
//doing the calculation
        _calculateInterpolatedPayout(achievement, points) {
            if (achievement < points[0].ach) return 0;
            debugger
            const lastPoint = points[points.length - 1];
            if (achievement >= lastPoint.ach) return lastPoint.payout;

            for (let i = 0; i < points.length - 1; i++) {
                if (achievement >= points[i].ach && achievement < points[i + 1].ach) {
                    const { ach: A0, payout: P0 } = points[i];
                    const { ach: A1, payout: P1 } = points[i + 1];
                    if (A1 === A0) { // Avoid divide by zero if duplicate achievement points
                        return P1;
                    }
                    return P0 + ((P1 - P0) / (A1 - A0)) * (achievement - A0);
                }
            }
            return 0;
        },


        onFetchUserData() {
            debugger
            const PsNumber = this.getView().byId("userIdInput").getValue();
            const oView = this.getView();
            debugger
            if (!PsNumber) {
                MessageToast.show("Please enter an Employee ID");
                return;
            }

            // Clear previous data and set the view to busy
            oView.getModel("simModel").setData({ employeeInfo: {}, assignments: [] });
            debugger
            oView.setBusy(true);

            const sBaseUrl = this._getExternalServiceRuntimeBaseURL();
            debugger
            const that = this; // Store reference to 'this' for use inside AJAX callbacks

            // --- Step 1: Fetch the main Employee Information ---
            const userUrl = sBaseUrl + `odata/v2/User?$filter=userId eq '${PsNumber}'&$select=userId,displayName,empInfo/jobInfoNav/employmentNav/startDate,empInfo/jobInfoNav/company,empInfo/jobInfoNav/payGrade,bonusTarget&$expand=empInfo/jobInfoNav/employmentNav&$format=json`;

            $.ajax({
                url: userUrl,
                method: "GET",
                success: (userData) => {
                    let employeeInfoData = {};
                    if (userData.d?.results?.length > 0) {
                        const fullRecord = userData.d.results[0];
                        debugger
                        const sStartDate = fullRecord.empInfo.jobInfoNav.results[0].employmentNav.startDate;
                        employeeInfoData = {
                            firstName: fullRecord.displayName,
                            payGrade: fullRecord.empInfo.jobInfoNav.results[0].payGrade,
                            company: fullRecord.empInfo.jobInfoNav.results[0].company,
                            startDate: sStartDate ? that._formatDate(sStartDate) : "",
                            bonusTarget: fullRecord.bonusTarget
                        };
                    }

                    // --- Step 2: Now that user data is fetched, fetch the Assignment data ---
                    const assignmentUrl = sBaseUrl + `odata/v2/cust_Assignmentdata?$filter=externalCode eq '${PsNumber}'&fromDate=2021-01-01&toDate=2040-01-30&$expand=cust_bonusplan&$format=json`;

                    $.ajax({
                        url: assignmentUrl,
                        method: "GET",
                        success: (assignmentData) => {
                            let assignmentsList = [];
                            if (assignmentData.d?.results?.length > 0) {
                                debugger
                                assignmentsList = assignmentData.d.results.map(assignment => {
                                    debugger
                                    const bonusPlan = assignment.cust_bonusplan || {};
                                    debugger
                                    const basisNum = Number(assignment.cust_basis) || 0;
                                    // function to calculate amount based on basis and weightage
                                    function calcAmount(weightage) {
                                        debugger
                                        var num = Number(weightage) || 0;
                                        return ((basisNum * num) / 100).toFixed(3);
                                    }

                                    debugger
                                    return {
                                        // Assignment Fields
                                        userId: assignment.externalCode,
                                        firstName: assignment.cust_Firstname,
                                        lastName: assignment.cust_lastname,
                                        bonusPlanName: assignment.cust_Bonusplanname,
                                        proration: assignment.cust_proration,
                                        startDate: that._formatDate(assignment.cust_Startdate),
                                        endDate: that._formatDate(assignment.cust_enddate),
                                        jobGrade: assignment.cust_jobgrade,
                                        country: assignment.cust_country,
                                        title: assignment.cust_title,
                                        currencyCode: assignment.cust_currencycode,
                                        basis: assignment.cust_basis,
                                        businessUnitName: assignment.cust_Businessunitname,
                                        deliveryUnitName: assignment.cust_Deliveryunitname,
                                        // Bonus Plan Fields
                                        bonusPlanData: {
                                            companyEbit: bonusPlan.cust_companyebit,
                                            companyEbitAmount: calcAmount(bonusPlan.cust_companyebit),

                                            invoicedRevenue: bonusPlan.cust_invoicerevenue,
                                            invoicedRevenueAmount: calcAmount(bonusPlan.cust_invoicerevenue),

                                            contributionMargin: bonusPlan.cust_contributionmargin,
                                            contributionMarginAmount: calcAmount(bonusPlan.cust_contributionmargin),

                                            employeeEngagement: bonusPlan.cust_employeengagement,
                                            employeeEngagementAmount: calcAmount(bonusPlan.cust_employeengagement),

                                            voluntaryAttrition: bonusPlan.cust_voluntaryattrition,
                                            voluntaryAttritionAmount: calcAmount(bonusPlan.cust_voluntaryattrition),

                                            cSat: bonusPlan.cust_C_SAT,
                                            cSatAmount: calcAmount(bonusPlan.cust_C_SAT),

                                            nps: bonusPlan.cust_NPS,
                                            npsAmount: calcAmount(bonusPlan.cust_NPS),

                                            coverage: bonusPlan.cust_Coverage,
                                            coverageAmount: calcAmount(bonusPlan.cust_Coverage),

                                            buildTechQuotient: bonusPlan.cust_buildtech,
                                            buildTechQuotientAmount: calcAmount(bonusPlan.cust_buildtech),

                                            wip: bonusPlan.cust_wip,
                                            wipAmount: calcAmount(bonusPlan.cust_wip),

                                            offshoreInvoicedRevenue: bonusPlan.cust_offshoreinvoice,
                                            offshoreInvoicedRevenueAmount: calcAmount(bonusPlan.cust_offshoreinvoice)
                                        },


                                    };
                                });
                            }

                            // --- Step 3: Combine all data and set the model once ---
                            const finalModelData = {
                                employeeInfo: employeeInfoData,
                                assignments: assignmentsList
                            };
                            oView.getModel("simModel").setData(finalModelData);
                            debugger
                            MessageToast.show(`Data fetched. Found ${finalModelData.assignments.length} assignment(s).`);
                            oView.setBusy(false); // Stop busy indicator
                        },
                        error: (oError) => {
                            that._handleError(oError);
                            oView.setBusy(false);
                        }
                    });
                },
                error: (oError) => {
                    that._handleError(oError);
                    oView.setBusy(false);
                }
            });
        },

        _formatDate(sDate) {
            if (!sDate || !sDate.includes("Date")) {
                debugger
                return "";
            }
            debugger
            const iTimestamp = parseInt(sDate.substr(6));
            debugger
            const oDate = new Date(iTimestamp);
            return DateFormat.getDateInstance({ pattern: "dd.MM.yyyy" }).format(oDate);
        },

        _getExternalServiceRuntimeBaseURL() {
            // This function remains the same
            const oComponent = this.getOwnerComponent();
            if (oComponent) {
                debugger
                return oComponent.getManifestObject()._oBaseUri._string;
            }
            console.error("Component could not be found.");
            return "";
        },

        _handleError(oError) {
            const sStatus = oError.status;
            const sStatusText = oError.statusText;
            MessageBox.error(`Failed to fetch data. Status: ${sStatus} (${sStatusText})`, {
                details: oError.responseText
            });
        }
    });
});










/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(['N/log', 'N/record'],
    /**
 * @param{log} log
 * @param{record} record
 */
    (log, record) => {
        /**
         * Defines the function definition that is executed before record is loaded.
         * @param {Object} scriptContext
         * @param {Record} scriptContext.newRecord - New record
         * @param {string} scriptContext.type - Trigger type; use values from the context.UserEventType enum
         * @param {Form} scriptContext.form - Current form
         * @param {ServletRequest} scriptContext.request - HTTP request information sent from the browser for a client action only.
         * @since 2015.2
         */
        const beforeLoad = (scriptContext) => {

        }

        /**
         * Defines the function definition that is executed before record is submitted.
         * @param {Object} scriptContext
         * @param {Record} scriptContext.newRecord - New record
         * @param {Record} scriptContext.oldRecord - Old record
         * @param {string} scriptContext.type - Trigger type; use values from the context.UserEventType enum
         * @since 2015.2
         */
        const beforeSubmit = (scriptContext) => {

        }

        /**
         * Defines the function definition that is executed after record is submitted.
         * @param {Object} scriptContext
         * @param {Record} scriptContext.newRecord - New record
         * @param {Record} scriptContext.oldRecord - Old record
         * @param {string} scriptContext.type - Trigger type; use values from the context.UserEventType enum
         * @since 2015.2
         */
        const afterSubmit = (scriptContext) => {
            try {
                    let purchaseOrder = record.create({
                    type: record.Type.PURCHASE_ORDER,
                    isDynamic: true
                });
                    purchaseOrder.setValue({
                    fieldId: 'entity',
                    value: 1894,
                });
                 
                    purchaseOrder.selectNewLine({
                        sublistId: 'item'
                    });
                    purchaseOrder.setCurrentSublistValue({
                        sublistId: 'item',
                        fieldId: 'item',
                        value: 100,
                    });
                     purchaseOrder.setCurrentSublistValue({
                        sublistId: 'item',
                        fieldId: 'quantity',
                        value: 25,
                    });
                
                    purchaseOrder.commitLine({
                        sublistId:'item'
                    });
                    const purchaseOrderId=purchaseOrder.save();

                    log.debug({
                        title:'purchase order created',
                        details:`internal ID ${purchaseOrder} `
                    })

            } catch (error) {
                log.error({
                    title:'enter po'
                })
            }

        }

        return {beforeLoad, beforeSubmit, afterSubmit}

    });

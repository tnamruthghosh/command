/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(['N/log', 'N/record', 'N/search'],
    /**
 * @param{log} log
 * @param{record} record
 * @param{search} search
 */
    (log, record, search) => {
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
                const salesSearch= search.create({
                    type: search.Type.SALES_ORDER,
                    title: 'SALES ORDER Search',
                    id: 'customsearch_salesorder_search',
                    columns: [{
                        name: 'tranid'
                    },{
                        name: 'entity'
                    }, {
                        name: 'subsidiary'
                    }, {
                        name: 'name'
                    }, {
                        name: 'amount'
                    },{
                        name: 'trandate'
                    }],
                    filters: ['status','anyof',]
                });
                salesSearch.run().each(result => {
                const docNumber = result.getValue({ name: 'tranid' });
   
 
                log.debug('Invoice', `Doc #: ${docNumber}`);
                return true;
        });

            } catch (error) {
                
            }
        }

        return {beforeLoad, beforeSubmit, afterSubmit}

    });

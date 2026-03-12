// Role Management
let currentUserRole = 'CreditManager'; // Default role

// Mock Data
let customers = [
    {
        id: 'B8234',
        name: 'DAVID JARVIS LTD',
        groupType: 'Group',
        linkedAccs: 'B8234, B8920',
        accountType: 'Pharmacy',
        creditTerms: '30E',
        currentLimit: '100,000',
        currentLimitNum: 100000,
        totalBal: '85,000',
        bsValuationNum: 200000,
        currentRatio: '1.2',
        paymentHistory: 'Good',
        riskLevel: 'Low Risk',
        status: 'Pending',
        reason: '',
        // Extended Details for Valuation Form
        regNo: '03821134',
        vatNo: 'GB262173517',
        director: 'Mrs Jasmeet Kaur Chahal',
        accStatus: 'Active',
        accAge: 'Sep 24',
        nhsCode: 'FAG47',
        avgScripts: '9,671',
        avgScriptsGroup: '24,715',
        annualScriptsGroup: '296,580',
        scriptMult: '9.35',
        haircut: '0.50',
        outstandingGroup: '61,201',
        overdueGroup: '63,356',
        directDebit: 'No',
        csLimit: '20,000',
        freehold: '0',
        netAssets: '-600,788',
        totalDebt: '71,675',
        lastFiled: '30-06-2024',
        dirGuar: true,
        crossGuar: true,
        paymentMethod: 'BACS'
    },
    {
        id: 'B8790',
        name: 'ALLRX HEALTHCARE LIMITED',
        groupType: 'Individual',
        linkedAccs: '',
        accountType: 'Wholesale',
        creditTerms: '60E',
        currentLimit: '30,000',
        currentLimitNum: 30000,
        totalBal: '28,000',
        bsValuationNum: 50000,
        currentRatio: '0.95',
        paymentHistory: 'Good',
        riskLevel: 'Moderate Risk',
        status: 'Pending',
        reason: '',
        regNo: '04912245',
        vatNo: 'GB212373999',
        director: 'John Doe',
        accStatus: 'Active',
        accAge: 'Jan 23',
        nhsCode: 'FAK99',
        avgScripts: '3,200',
        avgScriptsGroup: '3,200',
        annualScriptsGroup: '38,400',
        scriptMult: '8.5',
        haircut: '0.40',
        outstandingGroup: '15,000',
        overdueGroup: '0',
        directDebit: 'Yes',
        csLimit: '10,000',
        freehold: '50,000',
        netAssets: '150,000',
        totalDebt: '25,000',
        lastFiled: '31-12-2024',
        dirGuar: false,
        crossGuar: false,
        paymentMethod: 'Direct debit'
    },
    {
        id: 'B9011',
        name: 'THOMTREE PHARMACY',
        groupType: 'Individual',
        linkedAccs: '',
        accountType: 'Pharmacy',
        creditTerms: '30N',
        currentLimit: '10,000',
        currentLimitNum: 10000,
        totalBal: '9,500',
        bsValuationNum: 15000,
        currentRatio: '1.1',
        paymentHistory: 'Good',
        riskLevel: 'Very Low Risk',
        status: 'Pending',
        reason: '',
        regNo: '05671122',
        vatNo: 'GB342173555',
        director: 'Sarah Smith',
        accStatus: 'Active',
        accAge: 'Mar 25',
        nhsCode: 'FLL21',
        avgScripts: '1,500',
        avgScriptsGroup: '1,500',
        annualScriptsGroup: '18,000',
        scriptMult: '9.0',
        haircut: '0.50',
        outstandingGroup: '5,000',
        overdueGroup: '0',
        directDebit: 'No',
        csLimit: '5,000',
        freehold: '0',
        netAssets: '45,000',
        totalDebt: '2,000',
        lastFiled: '01-01-2025',
        dirGuar: true,
        crossGuar: false,
        paymentMethod: 'Credit card'
    },
    {
        id: 'B7721',
        name: 'MEDICARE HUB',
        groupType: 'Group',
        linkedAccs: 'B7721, B7722, B7750',
        accountType: 'Pharmacy',
        creditTerms: '60E',
        currentLimit: '250,000',
        currentLimitNum: 250000,
        totalBal: '245,000',
        bsValuationNum: 400000,
        currentRatio: '1.4',
        paymentHistory: 'Good',
        riskLevel: 'Low Risk',
        status: 'Pending',
        reason: '',
        regNo: '06781133',
        vatNo: 'GB552173666',
        director: 'Michael Brown',
        accStatus: 'Active',
        accAge: 'Oct 23',
        nhsCode: 'FMM43',
        avgScripts: '12,000',
        avgScriptsGroup: '35,000',
        annualScriptsGroup: '420,000',
        scriptMult: '9.35',
        haircut: '0.45',
        outstandingGroup: '180,200',
        overdueGroup: '12,000',
        directDebit: 'Yes',
        csLimit: '150,000',
        freehold: '200,000',
        netAssets: '1,200,000',
        totalDebt: '300,000',
        lastFiled: '30-09-2024',
        dirGuar: true,
        crossGuar: true,
        paymentMethod: 'BACS'
    },
    {
        id: 'B6654',
        name: 'WELLNESS PHARMA',
        groupType: 'Individual',
        linkedAccs: '',
        accountType: 'Retail',
        creditTerms: '30E',
        currentLimit: '50,000',
        currentLimitNum: 50000,
        totalBal: '42,000',
        bsValuationNum: 75000,
        currentRatio: '0.88',
        paymentHistory: 'Average',
        riskLevel: 'Moderate Risk',
        status: 'Pending',
        reason: '',
        regNo: '07891144',
        vatNo: 'GB662173777',
        director: 'Emma Wilson',
        accStatus: 'Active',
        accAge: 'Jun 24',
        nhsCode: 'FNN54',
        avgScripts: '4,500',
        avgScriptsGroup: '4,500',
        annualScriptsGroup: '54,000',
        scriptMult: '8.00',
        haircut: '0.50',
        outstandingGroup: '30,000',
        overdueGroup: '5,000',
        directDebit: 'No',
        csLimit: '15,000',
        freehold: '0',
        netAssets: '25,000',
        totalDebt: '10,000',
        lastFiled: '31-03-2024',
        dirGuar: false,
        crossGuar: false,
        paymentMethod: 'Cheque'
    },
    {
        id: 'B5543',
        name: 'HEALTH FIRST LTD',
        groupType: 'Individual',
        linkedAccs: '',
        accountType: 'Pharmacy',
        creditTerms: '90E',
        currentLimit: '15,000',
        currentLimitNum: 15000,
        totalBal: '14,200',
        bsValuationNum: 25000,
        currentRatio: '1.05',
        paymentHistory: 'Good',
        riskLevel: 'Low Risk',
        status: 'Pending',
        reason: '',
        regNo: '08901155',
        vatNo: 'GB772173888',
        director: 'David Green',
        accStatus: 'Active',
        accAge: 'Dec 24',
        nhsCode: 'FPP65',
        avgScripts: '2,100',
        avgScriptsGroup: '2,100',
        annualScriptsGroup: '25,200',
        scriptMult: '9.35',
        haircut: '0.50',
        outstandingGroup: '8,500',
        overdueGroup: '0',
        directDebit: 'Yes',
        csLimit: '10,000',
        freehold: '30,000',
        netAssets: '95,000',
        totalDebt: '5,000',
        lastFiled: '31-10-2024',
        dirGuar: false,
        crossGuar: false,
        paymentMethod: 'Direct debit'
    }
];

// Calculation utility for derived fields
customers.forEach(c => {
    // Limit Vs Potential is a percentage column: (Current Limit / B&S Valuation) * 100
    let percentage = (c.currentLimitNum / c.bsValuationNum) * 100;
    c.limitVsPotential = percentage.toFixed(0) + '%';

    // Suggested Limit is typically derived from the B&S Valuation itself
    let suggestedValue = c.bsValuationNum;

    // Logic to round Suggested Limit strictly to the nearest 1,000s
    c.suggestedLimitNum = Math.round(suggestedValue / 1000) * 1000;
    c.suggestedLimit = c.suggestedLimitNum.toLocaleString();

    // PHASE 4: Store original values for Reset functionality
    c.originalSuggestedLimitNum = c.suggestedLimitNum;
    c.originalSuggestedLimit = c.suggestedLimit;
});

function renderTable(dataToRender = customers) {
    const tbody = document.getElementById('tableBody');
    if (!tbody) return; // not on index page
    tbody.innerHTML = '';

    // Filter logic for Senior Manager: Only see accounts pending senior approval
    let filteredData = dataToRender;
    if (currentUserRole === 'SeniorManager') {
        filteredData = dataToRender.filter(c => c.status === 'Pending Senior Approval');
    } else {
        // For Credit Manager, show everything EXCEPT those processed by Senior Manager
        filteredData = dataToRender.filter(c => c.status !== 'Processed (Finance Enterprise)');
    }

    filteredData.forEach((c) => {
        // We need the absolute index from the original array for the onclick handlers
        const originalIndex = customers.findIndex(cust => cust.id === c.id);

        let statusClass = 'status-pending';
        if (c.status.includes('Approved')) statusClass = 'status-approved';
        if (c.status.includes('Edited')) statusClass = 'status-edited';
        if (c.status === 'Rejected') statusClass = 'status-rejected';
        if (c.status === 'Pending Senior Approval') statusClass = 'status-pending-senior';

        // High Value indicator (> 50,000)
        const isHighValue = c.suggestedLimitNum > 50000;
        const warningIcon = isHighValue ? `<i class="fas fa-exclamation-triangle text-warning ms-1" title="Requires Senior Management Approval (>£50k)"></i>` : '';

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><a href="#" onclick="openValuationModal(${originalIndex}); return false;" class="fw-bold fs-7 text-decoration-none" title="View Customer Valuation Details">${c.id}</a></td>
            <td>${c.name}</td>
            <td>${c.groupType}</td>
            <td><small class="text-muted">${c.linkedAccs || '-'}</small></td>
            <td>${c.accountType}</td>
            <td>${c.accAge}</td>
            <td>${c.creditTerms}</td>
            <td>${c.currentLimit}</td>
            <td>${c.totalBal}</td>
            <td>${c.limitVsPotential}</td>
            <td>${c.currentRatio}</td>
            <td>${c.paymentHistory}</td>
            <td><span class="badge ${c.riskLevel.includes('Low') ? 'bg-success' : 'bg-warning text-dark'}">${c.riskLevel}</span></td>
            <td class="fw-bold text-success">${c.suggestedLimit}${warningIcon}</td>
            <td><span class="status-badge ${statusClass}">${c.status}</span></td>
            <td class="text-center">
                <div class="row-actions">
                    ${(c.status === 'Pending' || (currentUserRole === 'SeniorManager' && c.status === 'Pending Senior Approval')) ? `
                        <button class="btn btn-sm btn-fe-green me-1" title="Approve" onclick="approve(${originalIndex})"><i class="fas fa-check"></i></button>
                        <button class="btn btn-sm btn-fe-orange me-1" title="Edit limit" onclick="openEditModal(${originalIndex})"><i class="fas fa-pencil-alt"></i></button>
                        <button class="btn btn-sm btn-fe-red" title="Reject" onclick="openRejectModal(${originalIndex})"><i class="fas fa-times"></i></button>
                    ` : `
                        <button class="btn btn-sm btn-secondary" title="Reset Action" onclick="resetAction(${originalIndex})"><i class="fas fa-undo"></i> Reset</button>
                    `}
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });

    // Update UI if empty for Senior Manager
    if (currentUserRole === 'SeniorManager' && filteredData.length === 0) {
        tbody.innerHTML = `<tr><td colspan="16" class="text-center py-4 text-muted">No high-value accounts (>£50k) currently pending senior approval.</td></tr>`;
    }
}

function switchRole(role) {
    currentUserRole = role;
    // Update visual style of the switcher
    const switcher = document.getElementById('roleSwitcher');
    const submitBtn = document.getElementById('globalSubmitContainer');
    
    if (role === 'SeniorManager') {
        switcher.classList.remove('bg-teal');
        switcher.classList.add('bg-primary');
        if (submitBtn) submitBtn.style.display = 'none';
    } else {
        switcher.classList.remove('bg-primary');
        switcher.classList.add('bg-teal');
        if (submitBtn) submitBtn.style.display = 'block';
    }
    renderTable();
}

function applyFilters() {
    const accountSearch = document.getElementById('filterAccountId').value.toLowerCase();
    const statusSearch = document.getElementById('filterStatus').value;
    const termSearch = document.getElementById('filterTerms').value;

    const limitMin = parseFloat(document.getElementById('filterLimitMin').value);
    const limitMax = parseFloat(document.getElementById('filterLimitMax').value);

    const suggMin = parseFloat(document.getElementById('filterSuggMin').value);
    const suggMax = parseFloat(document.getElementById('filterSuggMax').value);

    const potMin = parseFloat(document.getElementById('filterPotMin').value);
    const potMax = parseFloat(document.getElementById('filterPotMax').value);

    const filtered = customers.filter(c => {
        // String matches
        const matchesAccount = c.id.toLowerCase().includes(accountSearch);
        const matchesStatus = statusSearch === "" || c.status === statusSearch;
        const matchesTerm = termSearch === "" || c.creditTerms === termSearch;

        // Numerical range matches (stripping commas/percent for comparison)
        const currentLimitVal = parseFloat(c.currentLimit.replace(/,/g, ''));
        const suggestedLimitVal = c.suggestedLimitNum;
        const potPercentVal = parseFloat(c.limitVsPotential.replace('%', ''));

        const isLimitInRange = (isNaN(limitMin) || currentLimitVal >= limitMin) && (isNaN(limitMax) || currentLimitVal <= limitMax);
        const isSuggInRange = (isNaN(suggMin) || suggestedLimitVal >= suggMin) && (isNaN(suggMax) || suggestedLimitVal <= suggMax);
        const isPotInRange = (isNaN(potMin) || potPercentVal >= potMin) && (isNaN(potMax) || potPercentVal <= potMax);

        return matchesAccount && matchesStatus && matchesTerm && isLimitInRange && isSuggInRange && isPotInRange;
    });

    renderTable(filtered);
}

function resetFilters() {
    document.getElementById('filterAccountId').value = '';
    document.getElementById('filterStatus').value = '';
    document.getElementById('filterTerms').value = '';
    document.getElementById('filterLimitMin').value = '';
    document.getElementById('filterLimitMax').value = '';
    document.getElementById('filterSuggMin').value = '';
    document.getElementById('filterSuggMax').value = '';
    document.getElementById('filterPotMin').value = '';
    document.getElementById('filterPotMax').value = '';

    renderTable(customers);
}

function approve(index) {
    const c = customers[index];
    if (currentUserRole === 'SeniorManager') {
        c.status = 'Processed (Finance Enterprise)';
    } else {
        // Manager action
        if (c.suggestedLimitNum > 50000) {
            c.status = 'Approved (Pending Final)';
        } else {
            c.status = 'Approved';
        }
    }
    renderTable();
}

function resetAction(index) {
    customers[index].status = 'Pending';
    customers[index].reason = '';

    // Restore original formulaic limits
    customers[index].suggestedLimitNum = customers[index].originalSuggestedLimitNum;
    customers[index].suggestedLimit = customers[index].originalSuggestedLimit;

    renderTable();
}

function openValuationModal(index) {
    const c = customers[index];

    // Map expanded data to the high-fidelity modal fields
    document.getElementById('modalValRegNo').value = c.regNo || '';
    document.getElementById('modalValVatNo').value = c.vatNo || '';
    document.getElementById('modalValName').value = c.name || '';
    document.getElementById('modalValDirector').value = c.director || '';
    document.getElementById('modalValStatus').value = c.accStatus || '';
    document.getElementById('modalValBizType').value = c.accountType || '';
    document.getElementById('modalValAccAge').value = c.accAge || '';
    document.getElementById('modalValPayTerm').value = c.creditTerms || '';

    document.getElementById('modalValNhsCode').value = c.nhsCode || '';
    document.getElementById('modalValAvgScripts').value = c.avgScripts || '';
    document.getElementById('modalValAvgScriptsGroup').value = c.avgScriptsGroup || '';
    document.getElementById('modalValAnnualScripts').value = c.annualScriptsGroup || '';
    document.getElementById('modalValScriptMult').value = c.scriptMult || '';
    document.getElementById('modalValHaircut').value = c.haircut || '';

    document.getElementById('modalValCreditLimit').value = c.currentLimit || '';
    document.getElementById('modalValOutstanding').value = c.outstandingGroup || '';
    document.getElementById('modalValOverdue').value = c.overdueGroup || '';
    document.getElementById('modalValDD').value = c.directDebit || '';

    document.getElementById('modalValCompType').value = 'Private limited with Share Capital';
    document.getElementById('modalValCSLimit').value = c.csLimit || '';
    document.getElementById('modalValFreehold').value = c.freehold || '';
    document.getElementById('modalValNetAssets').value = c.netAssets || '';
    document.getElementById('modalValTotalDebt').value = c.totalDebt || '';
    document.getElementById('modalValPayHist').value = c.paymentHistory || 'Good';
    document.getElementById('modalValRatio').value = c.currentRatio || '';
    document.getElementById('modalValRisk').value = c.riskLevel || '';
    document.getElementById('modalValLastFiled').value = c.lastFiled || '';
    document.getElementById('modalValPayHist').value = c.paymentHistory || 'Good';
    
    // Guarantees (New Phase 7/9)
    document.getElementById('modalValDirGuar').checked = c.dirGuar || false;
    document.getElementById('modalValCrossGuar').checked = c.crossGuar || false;

    // Sync to Credit Info Screen fields if they exist on the page
    const ciPayHist = document.getElementById('ciPayHist');
    const ciDirGuar = document.getElementById('ciDirGuar');
    const ciCrossGuar = document.getElementById('ciCrossGuar');

    if (ciPayHist) ciPayHist.value = c.paymentHistory || 'Good';
    if (ciPayMethod) ciPayMethod.value = c.paymentMethod || 'BACS';
    if (ciDirGuar) ciDirGuar.checked = c.dirGuar || false;
    if (ciCrossGuar) ciCrossGuar.checked = c.crossGuar || false;

    // Big Display Totals
    document.getElementById('modalValBsValuation').innerText = c.bsValuationNum.toLocaleString();
    document.getElementById('modalValExistingLimit').innerText = c.currentLimit;
    document.getElementById('modalValPotentialLimit').innerText = c.suggestedLimit;

    const valuationModal = new bootstrap.Modal(document.getElementById('valuationModal'));
    valuationModal.show();
}

function toggleOtherReason(type) {
    const reasonSelect = document.getElementById(`${type}Reason`);
    const otherContainer = document.getElementById(`${type}OtherContainer`);
    const otherTextarea = document.getElementById(`${type}ReasonOther`);

    if (reasonSelect.value === 'Others') {
        otherContainer.style.display = 'block';
        otherTextarea.setAttribute('required', 'required');
    } else {
        otherContainer.style.display = 'none';
        otherTextarea.removeAttribute('required');
    }
}

let activeEditIndex = -1;
function openEditModal(index) {
    activeEditIndex = index;
    const c = customers[index];
    document.getElementById('editAccountId').value = c.id;
    document.getElementById('editCurrentLimit').value = c.currentLimit;

    // Check if previously edited
    if (c.reason && c.status === 'Approved (Edited)') {
        document.getElementById('editPotentialLimit').value = c.suggestedLimitNum.toFixed(2);

        const presetOptions = ["Business Expansion", "Director Guarantee Provided", "Seasonal Demand"];
        if (presetOptions.includes(c.reason)) {
            document.getElementById('editReason').value = c.reason;
            document.getElementById('editOtherContainer').style.display = 'none';
        } else {
            document.getElementById('editReason').value = 'Other';
            document.getElementById('editOtherContainer').style.display = 'block';
            document.getElementById('editReasonOther').value = c.reason;
        }
    } else {
        document.getElementById('editPotentialLimit').value = c.suggestedLimitNum.toFixed(2);
        document.getElementById('editReason').value = '';
        document.getElementById('editOtherContainer').style.display = 'none';
        document.getElementById('editReasonOther').value = '';
    }

    const editModal = new bootstrap.Modal(document.getElementById('editModal'));
    editModal.show();
}

function saveEdit() {
    const form = document.getElementById('editForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const newLimit = document.getElementById('editPotentialLimit').value;
    let reason = document.getElementById('editReason').value;
    if (reason === 'Other') {
        reason = document.getElementById('editReasonOther').value;
    }

    if (isNaN(parseFloat(newLimit))) {
        alert("Please enter a valid amount.");
        return;
    }

    customers[activeEditIndex].suggestedLimitNum = parseFloat(newLimit);
    customers[activeEditIndex].suggestedLimit = parseFloat(newLimit).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    
    if (currentUserRole === 'SeniorManager') {
        customers[activeEditIndex].status = 'Processed (Finance Enterprise)';
    } else {
        if (parseFloat(newLimit) > 50000) {
            customers[activeEditIndex].status = 'Approved (Pending Final)';
        } else {
            customers[activeEditIndex].status = 'Approved (Edited)';
        }
    }
    customers[activeEditIndex].reason = reason;

    bootstrap.Modal.getInstance(document.getElementById('editModal')).hide();
    renderTable();
}

let activeRejectIndex = -1;
function openRejectModal(index) {
    activeRejectIndex = index;
    const c = customers[index];
    document.getElementById('rejectCustomerName').innerText = c.name;
    document.getElementById('rejectReason').value = '';
    document.getElementById('rejectOtherContainer').style.display = 'none';
    document.getElementById('rejectReasonOther').value = '';

    const rejectModal = new bootstrap.Modal(document.getElementById('rejectModal'));
    rejectModal.show();
}

function saveReject() {
    const form = document.getElementById('rejectForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    let reason = document.getElementById('rejectReason').value;
    if (reason === 'Other') {
        reason = document.getElementById('rejectReasonOther').value;
    }
    
    const c = customers[activeRejectIndex];
    if (currentUserRole === 'SeniorManager') {
        c.status = 'Processed (Finance Enterprise)';
        c.reason = reason;
    } else {
        c.status = 'Rejected';
        c.reason = reason;
    }

    bootstrap.Modal.getInstance(document.getElementById('rejectModal')).hide();
    renderTable();
}

function submitAll() {
    if (currentUserRole === 'CreditManager') {
        const pending = customers.filter(c => c.status === 'Pending').length;
        if (pending > 0) {
            alert(`You still have ${pending} records pending review. Please review all items before final submission.`);
            return;
        }

        // Processing Manager Submission
        let routedToSenior = [];
        customers.forEach(c => {
            if (c.suggestedLimitNum > 50000 && (c.status === 'Approved (Pending Final)' || c.status === 'Approved (Edited)')) {
                // Route high-value approvals to Senior Management
                c.status = 'Pending Senior Approval';
                routedToSenior.push(c);
            } else if (c.status === 'Approved' || c.status === 'Approved (Edited)' || c.status === 'Rejected') {
                // Standard actioned accounts (<=50k) or rejections are finalized and removed from view
                c.status = 'Processed (Finance Enterprise)';
            }
        });

        // Show Success Modal
        const successModal = new bootstrap.Modal(document.getElementById('submitSuccessModal'));
        document.getElementById('submitSuccessMessage').innerText = `Standard accounts (≤£50k) have been finalized and recorded in Finance Enterprise.`;
        
        const highValueAlert = document.getElementById('highValueAlert');
        const viewEmailBtn = document.getElementById('viewEmailBtn');
        
        if (routedToSenior.length > 0) {
            highValueAlert.classList.remove('d-none');
            viewEmailBtn.classList.remove('d-none');
            document.getElementById('highValueCount').innerText = routedToSenior.length;
        } else {
            highValueAlert.classList.add('d-none');
            viewEmailBtn.classList.add('d-none');
        }
        
        successModal.show();
    }
    renderTable();
}

function openEmailMock() {
    const routedToSenior = customers.filter(c => c.status === 'Pending Senior Approval');
    const emailTbody = document.getElementById('emailMockTableBody');
    emailTbody.innerHTML = '';
    
    routedToSenior.forEach(c => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${c.id}</td>
            <td>${c.name}</td>
            <td class="fw-bold text-success">£${c.suggestedLimit}</td>
            <td><small>${c.reason || 'N/A'}</small></td>
        `;
        emailTbody.appendChild(tr);
    });
    
    const emailModal = new bootstrap.Modal(document.getElementById('emailMockModal'));
    emailModal.show();
}

// Initialize
// Initialize
if (document.getElementById('tableBody')) {
    renderTable();
}



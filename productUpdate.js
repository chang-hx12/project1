let isChangingStatus = false;

let originalPrice;

function PriceField() {
    var status = document.querySelector('select[name="status"]').value;
    var priceRow = document.getElementById('priceRow');
    var priceInput = document.querySelector('input[name="price"]');

    if (status === '나눔') {
        // 기존 가격 저장 (단 한 번만)
        if (originalPrice === undefined || originalPrice === '') {
            originalPrice = priceInput.value;
        }
        priceRow.style.display = 'none';
        priceInput.required = false;
        priceInput.value = 0;
    } else {
        // 기존 가격 복원
        priceRow.style.display = '';
        priceInput.required = true;
        if (originalPrice !== undefined && originalPrice !== '0') {
            priceInput.value = originalPrice;
        }
    }
}

function finishStatus() {
    if (isChangingStatus) return;
    var statusSelect = document.querySelector('select[name="status"]');
    var status = statusSelect.value;

    if (status === '판매완료') {
        if (confirm("판매완료로 설정하겠습니까?\n판매완료로 수정완료 시 수정이 불가합니다.")) {
            var finishClear = document.querySelectorAll('tr.finish');
            finishClear.forEach(tr => tr.style.display = 'none');
        } else {
            isChangingStatus = true;
            statusSelect.value = "판매중";
            PriceField();
            setTimeout(() => {
                isChangingStatus = false;
            }, 0);
        }
    } else {
        var finishRows = document.querySelectorAll('tr.finish');
        finishRows.forEach(tr => tr.style.display = '');
        PriceField();
    }
}

document.addEventListener('DOMContentLoaded', function() {
    PriceField();
    finishStatus();
    var statusSelect = document.querySelector('select[name="status"]');
    statusSelect.addEventListener('change', function() {
        PriceField();
        finishStatus();
    });
});

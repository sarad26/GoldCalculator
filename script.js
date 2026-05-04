 const fmt  = v => '₹' + v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmtS = v => '₹' + Math.round(v).toLocaleString('en-IN');

  function calculate() {
    const rate         = parseFloat(document.getElementById('rate').value)         || 0;
    const weight       = parseFloat(document.getElementById('weight').value)       || 0;
    const wastageP     = parseFloat(document.getElementById('wastageP').value)     || 0;
    const makingP      = parseFloat(document.getElementById('makingP').value)      || 0;
    const gstP         = parseFloat(document.getElementById('gstP').value)         || 0;
    const otherCharges = parseFloat(document.getElementById('otherCharges').value) || 0;

    // Gold value
    const goldAmt = rate * weight;

    // Wastage
    const wastageGrams = weight * (wastageP / 100);
    const wastageAmt   = rate * wastageGrams;           // wastage grams × rate

    // Making charges on gold amount
    const makingAmt = goldAmt * (makingP / 100);

    // Subtotal before GST
    const subtotal = goldAmt + wastageAmt + makingAmt;

    // GST on subtotal
    const gstAmt = subtotal * (gstP / 100);

    // Grand total
    const total = subtotal + gstAmt + otherCharges;

    // Update DOM
    document.getElementById('goldAmount').textContent   = fmt(goldAmt);
    document.getElementById('wastageGrams').textContent = wastageGrams.toFixed(2);
    document.getElementById('wastageAmt').textContent   = fmt(wastageAmt);
    document.getElementById('makingAmt').textContent    = fmt(makingAmt);
    document.getElementById('subtotal').textContent     = fmt(subtotal);
    document.getElementById('gstAmt').textContent       = fmt(gstAmt);
    document.getElementById('totalAmount').textContent  = fmt(total);

    // Chips
    document.getElementById('c1').textContent = fmtS(goldAmt);
    document.getElementById('c2').textContent = fmtS(wastageAmt);
    document.getElementById('c3').textContent = fmtS(makingAmt);
    document.getElementById('c4').textContent = fmtS(gstAmt);
    document.getElementById('c5').textContent = fmtS(otherCharges);
  }

  // Init
  calculate();
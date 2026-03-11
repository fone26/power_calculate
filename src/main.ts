export function initApp(): void {
  const app = document.getElementById('app');

  if (!app) {
    console.error('App element not found');
    return;
  }

  app.innerHTML = `
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div class="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden">
        <!-- Header -->
        <div class="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-8 text-white">
          <div class="flex items-center justify-center mb-2">
            <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
          </div>
          <h1 class="text-2xl font-bold text-center">充电费用计算器</h1>
          <p class="text-center text-blue-100 text-sm mt-2">快速计算您的充电费用</p>
        </div>
        
        <!-- Content -->
        <div class="px-6 py-8">
          <!-- Input Section -->
          <div class="mb-6">
            <label for="percentage" class="block text-gray-700 font-semibold mb-3 text-base">
              充电百分比
            </label>
            <div class="relative">
              <input 
                type="number" 
                id="percentage" 
                placeholder="请输入充电百分比"
                min="0"
                max="100"
                step="0.1"
                class="w-full px-4 py-4 text-lg border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none transition-colors"
              />
              <span class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">%</span>
            </div>
          </div>
          
          <!-- Calculate Button -->
          <button 
            id="calculateBtn"
            class="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-4 px-6 rounded-2xl text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 active:scale-95"
          >
            计算费用
          </button>
          
          <!-- Result Section -->
          <div id="resultSection" class="mt-6 hidden">
            <div class="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-6">
              <div class="text-center">
                <p class="text-gray-600 text-sm mb-2">充电费用</p>
                <p id="resultAmount" class="text-4xl font-bold text-green-600"></p>
                <p class="text-gray-500 text-xs mt-3">计算公式：充电百分比 × (1.2 ÷ 80)</p>
              </div>
            </div>
          </div>
          
          <!-- Info Card -->
          <div class="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div class="flex items-start">
              <svg class="w-5 h-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <p class="text-sm text-gray-700">
                <span class="font-semibold">说明：</span>充电费用 = 充电百分比 × 0.015元，即每充1%需要0.015元
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Add event listeners
  const percentageInput = document.getElementById('percentage') as HTMLInputElement;
  const calculateBtn = document.getElementById('calculateBtn') as HTMLButtonElement;
  const resultSection = document.getElementById('resultSection') as HTMLDivElement;
  const resultAmount = document.getElementById('resultAmount') as HTMLParagraphElement;

  // Calculate function
  function calculate() {
    const percentage = parseFloat(percentageInput.value);
    
    if (isNaN(percentage)) {
      alert('请输入有效的充电百分比');
      percentageInput.focus();
      return;
    }

    if (percentage < 0 || percentage > 100) {
      alert('充电百分比应在 0-100 之间');
      percentageInput.focus();
      return;
    }

    // Calculate: percentage * (1.2/80)
    const cost = percentage * (1.2 / 80);
    
    // Display result
    resultAmount.textContent = `¥ ${cost.toFixed(2)}`;
    resultSection.classList.remove('hidden');
    
    // Add animation
    resultSection.style.animation = 'fadeIn 0.3s ease-in';
  }

  // Button click event
  calculateBtn.addEventListener('click', calculate);

  // Enter key event
  percentageInput.addEventListener('keypress', (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      calculate();
    }
  });

  // Real-time calculation (optional)
  percentageInput.addEventListener('input', () => {
    const percentage = parseFloat(percentageInput.value);
    
    if (!isNaN(percentage) && percentage >= 0 && percentage <= 100) {
      const cost = percentage * (1.2 / 80);
      resultAmount.textContent = `¥ ${cost.toFixed(2)}`;
      resultSection.classList.remove('hidden');
    } else {
      resultSection.classList.add('hidden');
    }
  });
}

import { useState, useEffect } from 'react';
import bgImage from '../assets/images/optimized-bg.webp';

export function PerformanceIssues() {
  const [heavyData, setHeavyData] = useState<any[]>([]);
  const [dynamicContent, setDynamicContent] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      const start = performance.now();
      const heavyArray = [];
      for (let i = 0; i < 100000; i++) {
        heavyArray.push({
          id: i,
          value: Math.random() * 1000,
          computed: fibonacci(20),
          timestamp: Date.now()
        });
      }
      setHeavyData(heavyArray);
      console.log(`Heavy computation took: ${performance.now() - start}ms`);
    }, 0);
  
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDynamicContent('This is the heading.');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleHeavyClick = () => {
    setTimeout(() => {
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += Math.sqrt(i) * Math.random();
    }
    alert(`Computation complete! Result: ${Math.floor(result)}`);
  }, 0);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Performance Issues Demo</h3>
        
        <div className="space-y-2">
          <p>Large unoptimized image (LCP issue):</p>
          <img
            src={bgImage}
            width={1200}
            height={800}
            alt="Dashboard Background"
            
          />
          
        </div>
      </div>

      <div className="space-y-2">
        <p>Click this button for heavy computation (INP issue):</p>
        <button 
          onClick={handleHeavyClick}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          Trigger Heavy Computation
        </button>
      </div>

      <div className="space-y-2">
        <p>Content below will appear after 2 seconds (CLS issue):</p>
        
          <div className="min-h-[60px] p-4 bg-yellow-100 border border-yellow-300 rounded transition-all"
          style={{ visibility: dynamicContent ? 'visible' : 'hidden' }}
          >
            {dynamicContent && <p>{dynamicContent}</p>}
          </div>
        
        <p>This paragraph will be pushed down when the content above loads.</p>
      </div>

      <div className="space-y-2">
        <p>Heavy data rendering (impacts LCP):</p>
        <div className="max-h-32 overflow-y-auto border rounded p-2">
          {heavyData.slice(0, 50).map(item => (
            <div key={item.id} className="text-xs py-1 border-b">
              ID: {item.id}, Value: {item.value.toFixed(2)}, Fib: {item.computed}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <p>Web font loading (potential CLS):</p>
        <div style={{ fontFamily: 'Georgia, serif' }}>
          <p>This text might shift when web fonts load</p>
        </div>
      </div>
    </div>
  );
}

function fibonacci(n: number): number {
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}

export function simulateNetworkDelay(ms: number = 1000): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function heavyDOMManipulation() {
  const elements = document.querySelectorAll('*');
  elements.forEach(el => {
    el.getBoundingClientRect();
    el.scrollTop;
  });
}
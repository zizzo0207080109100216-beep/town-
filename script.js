import React, { useState, useEffect } from 'react';

const AEDGame = () => {
  const [money, setMoney] = useState(100000);
  const [day, setDay] = useState(1);
  const [lives, setLives] = useState(0);
  const [scene, setScene] = useState('town');
  const [installations, setInstallations] = useState([]);
  const [emergency, setEmergency] = useState(null);
  const [compressions, setCompressions] = useState(0);
  const [dialog, setDialog] = useState(null);
  const [showIntro, setShowIntro] = useState(true);
  const [introPage, setIntroPage] = useState(0);
  
  const introStory = [
    {title: 'ようこそ!', text: 'この街では、あなたがAED管理者として、みんなの命を守る大切な役割を担います。', emoji: '🌟', bgColor: 'from-blue-400 to-purple-400'},
    {title: 'AEDを設置しよう', text: '駅前、公園、学校など、様々な場所にAEDを設置できます。人通りが多い場所ほど重要です!', emoji: '❤️', bgColor: 'from-red-400 to-pink-400'},
    {title: '住民と仲良くなろう', text: '個性豊かな住民たちと話したりして友好度を上げましょう!', emoji: '👥', bgColor: 'from-green-400 to-blue-400'},
    {title: '緊急事態に備えよう', text: 'ときどき住民が倒れる緊急事態が発生!適切な処置とAEDで命を救いましょう。', emoji: '🚨', bgColor: 'from-orange-400 to-red-400'},
    {title: 'さあ、始めよう!', text: 'あなたの手で、この街を命を守る素敵な街にしてください。みんながあなたを待っています!', emoji: '✨', bgColor: 'from-yellow-400 to-orange-400'}
  ];
  
  const npcs = [
    {id: 1, name: 'たなか先生', emoji: '🧑', location: 'hospital', talk: 'AEDの使い方を教えるよ'},
    {id: 2, name: 'さくらちゃん', emoji: '👧', location: 'park', talk: '一緒に走ろう'},
    {id: 3, name: 'やまだ駅長', emoji: '👴', location: 'station', talk: '安全第一です'},
    {id: 4, name: 'みきちゃん', emoji: '👩', location: 'mall', talk: 'お買い物楽しいね'},
    {id: 5, name: 'けんた君', emoji: '👦', location: 'school', talk: 'サッカーしようぜ'},
    {id: 6, name: 'すずきさん', emoji: '🧓', location: 'park', talk: 'のんびりいこう'},
    {id: 7, name: 'ゆいちゃん', emoji: '👧', location: 'town', talk: 'お弁当美味しいよ'},
    {id: 8, name: 'こうじ君', emoji: '👨', location: 'station', talk: '安全第一だ'},
    {id: 9, name: 'まりこ先生', emoji: '👩', location: 'school', talk: '教育は大切よ'},
    {id: 10, name: 'ひろし', emoji: '🎸', location: 'mall', talk: '音楽で元気出そう'},
    {id: 11, name: 'あやめさん', emoji: '📚', location: 'hospital', talk: '本を読もう'},
    {id: 12, name: 'だいち君', emoji: '⚾', location: 'park', talk: '野球しようぜ'}
  ];

  const emergencyTypes = [
    {type: 'cardiac', name: '心停止', needsAED: true, needsCPR: true, symptom: '反応なし呼吸なし', emoji: '💔'},
    {type: 'choking', name: '窒息', needsAED: false, needsCPR: false, symptom: '喉を押さえて苦しそう', emoji: '😰'},
    {type: 'faint', name: '失神', needsAED: false, needsCPR: false, symptom: '一時的な意識消失', emoji: '😵'}
  ];

  const locations = [
    {id: 'town', name: '町の広場', emoji: '🏘️', cost: 0},
    {id: 'station', name: '駅前', emoji: '🚉', cost: 0},
    {id: 'hospital', name: '病院', emoji: '🏥', cost: 50000},
    {id: 'mall', name: 'モール', emoji: '🏬', cost: 80000},
    {id: 'park', name: '公園', emoji: '🌳', cost: 30000},
    {id: 'school', name: '学校', emoji: '🏫', cost: 60000}
  ];

  const [unlocked, setUnlocked] = useState(['town', 'station']);

  useEffect(() => {
    const timer = setInterval(() => {
      setDay(d => d + 1);
      setMoney(m => m + 1000 * installations.length);
      
      if (Math.random() < 0.3 && installations.length > 0 && !emergency) {
        triggerEmergency();
      }
    }, 10000);
    
    return () => clearInterval(timer);
  }, [installations.length, emergency]);

  const triggerEmergency = () => {
    const availableNPCs = npcs.filter(n => unlocked.includes(n.location));
    if (availableNPCs.length === 0) return;
    
    const npc = availableNPCs[Math.floor(Math.random() * availableNPCs.length)];
    const type = emergencyTypes[Math.floor(Math.random() * emergencyTypes.length)];
    
    setEmergency({npc, type, location: npc.location, phase: 'alert'});
    setCompressions(0);
    setScene(npc.location);
  };

  const goTo = (locId) => {
    const loc = locations.find(l => l.id === locId);
    if (!unlocked.includes(locId)) {
      if (money >= loc.cost) {
        setMoney(money - loc.cost);
        setUnlocked([...unlocked, locId]);
        alert(`${loc.emoji} ${loc.name}が使えるようになった!`);
      } else {
        alert('お金が足りません!');
        return;
      }
    }
    setScene(locId);
  };

  const installAED = () => {
    if (installations.includes(scene)) {
      alert('もう設置済みです!');
      return;
    }
    if (money < 50000) {
      alert('お金が足りません!');
      return;
    }
    setMoney(money - 50000);
    setInstallations([...installations, scene]);
    alert('AEDを設置しました!');
  };

  const startCPR = () => {
    if (emergency.type.needsCPR) {
      setEmergency({...emergency, phase: 'cpr'});
    } else {
      succeedWithoutAED();
    }
  };

  const compress = () => {
    const newCount = compressions + 1;
    setCompressions(newCount);
    if (newCount >= 30) {
      if (emergency.type.needsAED) {
        setEmergency({...emergency, phase: 'aed'});
      } else {
        succeedWithoutAED();
      }
    }
  };

  const useAED = () => {
    if (!emergency.type.needsAED) {
      alert('❌ このケースではAEDは不要です!');
      failEmergency();
      return;
    }
    if (!installations.includes(emergency.location)) {
      alert('❌ この場所にはAEDがありません!');
      failEmergency();
      return;
    }
    setLives(lives + 1);
    setMoney(money + 30000);
    alert(`🎉 ${emergency.npc.name}を救いました! +30,000ベル`);
    setEmergency(null);
  };

  const succeedWithoutAED = () => {
    setLives(lives + 1);
    setMoney(money + 20000);
    alert(`✨ ${emergency.npc.name}が回復しました! +20,000ベル`);
    setEmergency(null);
  };

  const failEmergency = () => {
    alert(`😢 ${emergency.npc.name}を救えませんでした...`);
    setEmergency(null);
  };

  const currentLocation = locations.find(l => l.id === scene);
  const npcsHere = npcs.filter(n => n.location === scene);
  const hasAED = installations.includes(scene);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-200 to-green-100 p-4">
      {showIntro && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-3">
          <div className="bg-white rounded-3xl shadow-2xl p-4 sm:p-8 max-w-2xl w-full border-4 border-yellow-400 max-h-screen overflow-y-auto">
            <div className={`bg-gradient-to-r ${introStory[introPage].bgColor} p-4 sm:p-6 rounded-2xl mb-4`}>
              <div className="text-6xl sm:text-8xl text-center mb-3">{introStory[introPage].emoji}</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-3">
                {introStory[introPage].title}
              </h2>
              <p className="text-white text-base sm:text-lg text-center leading-relaxed">
                {introStory[introPage].text}
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 mb-4">
              {introStory.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all ${
                    i === introPage ? 'bg-blue-500 w-6 sm:w-8' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              {introPage > 0 && (
                <button
                  onClick={() => setIntroPage(introPage - 1)}
                  className="flex-1 py-3 bg-gray-400 text-white text-lg font-bold rounded-xl hover:bg-gray-500"
                >
                  ← 戻る
                </button>
              )}
              {introPage < introStory.length - 1 ? (
                <button
                  onClick={() => setIntroPage(introPage + 1)}
                  className="flex-1 py-3 bg-blue-500 text-white text-lg font-bold rounded-xl hover:bg-blue-600"
                >
                  次へ →
                </button>
              ) : (
                <button
                  onClick={() => setShowIntro(false)}
                  className="flex-1 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white text-lg font-bold rounded-xl hover:from-green-600 hover:to-blue-600 animate-pulse"
                >
                  ゲームスタート! 🎮
                </button>
              )}
            </div>

            <button
              onClick={() => setShowIntro(false)}
              className="w-full mt-2 py-2 text-gray-500 text-sm hover:text-gray-700"
            >
              スキップ
            </button>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-4 mb-4 border-4 border-yellow-300">
          <h1 className="text-2xl font-bold text-pink-600 mb-3">❤️ 救命の街</h1>
          <div className="grid grid-cols-3 gap-2 text-sm">
            <div className="bg-yellow-100 p-2 rounded text-center font-bold">💰 {money.toLocaleString()}ベル</div>
            <div className="bg-pink-100 p-2 rounded text-center font-bold">❤️ 救命: {lives}</div>
            <div className="bg-blue-100 p-2 rounded text-center font-bold">📅 {day}日目</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-4 mb-4 border-4 border-green-300">
          <h2 className="text-lg font-bold mb-3">📍 場所を選ぶ</h2>
          <div className="grid grid-cols-3 gap-2">
            {locations.map(loc => {
              const isUnlocked = unlocked.includes(loc.id);
              const isCurrent = loc.id === scene;
              return (
                <button
                  key={loc.id}
                  onClick={() => goTo(loc.id)}
                  className={`p-3 rounded-xl shadow transition ${
                    isCurrent ? 'bg-blue-400 text-white scale-105' : 
                    isUnlocked ? 'bg-green-100 hover:bg-green-200' : 'bg-gray-200'
                  }`}
                >
                  <div className="text-3xl">{loc.emoji}</div>
                  <div className="font-bold text-xs">{loc.name}</div>
                  {!isUnlocked && <div className="text-xs">{loc.cost.toLocaleString()}ベル</div>}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-4 border-4 border-blue-300">
          <div className="text-center mb-4">
            <div className="text-6xl mb-2">{currentLocation.emoji}</div>
            <h2 className="text-2xl font-bold">{currentLocation.name}</h2>
          </div>
          <div className="grid grid-cols-3 gap-3 mb-4">
            {npcsHere.map(npc => (
              <button
                key={npc.id}
                onClick={() => setDialog(npc)}
                className="bg-yellow-100 p-3 rounded-xl border-2 border-yellow-300 hover:scale-105 transition"
              >
                <div className="text-4xl mb-1">{npc.emoji}</div>
                <div className="font-bold text-sm">{npc.name}</div>
              </button>
            ))}
          </div>
          <button
            onClick={installAED}
            disabled={hasAED}
            className={`w-full py-3 rounded-xl font-bold shadow-lg ${
              hasAED ? 'bg-gray-300 text-gray-500' : 'bg-gradient-to-r from-red-400 to-pink-500 text-white'
            }`}
          >
            {hasAED ? '❤️ AED設置済み' : '❤️ AEDを設置 (50,000ベル)'}
          </button>
        </div>
      </div>

      {dialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setDialog(null)}>
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full border-4 border-purple-300" onClick={e => e.stopPropagation()}>
            <div className="text-center mb-4">
              <div className="text-6xl mb-2">{dialog.emoji}</div>
              <h3 className="text-xl font-bold text-purple-700">{dialog.name}</h3>
            </div>
            <div className="bg-purple-50 p-4 rounded-xl mb-4 border-2 border-purple-200">
              <p className="text-center">{dialog.talk}</p>
            </div>
            <button onClick={() => setDialog(null)} className="w-full py-3 bg-purple-500 text-white rounded-xl font-bold hover:bg-purple-600">
              またね! 👋
            </button>
          </div>
        </div>
      )}

      {emergency && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full border-4 border-red-500">
            <div className="text-center mb-4">
              <div className="text-6xl mb-2">⚠️</div>
              <h2 className="text-2xl font-bold text-red-600 mb-2">🚨 緊急事態!</h2>
              <div className="text-5xl mb-2">{emergency.npc.emoji}</div>
              <p className="text-lg font-bold mb-2">{emergency.npc.name}が倒れました!</p>
              <div className="bg-yellow-100 border-2 border-yellow-400 rounded-lg p-3">
                <p className="font-bold">{emergency.type.emoji} {emergency.type.name}</p>
                <p className="text-sm">{emergency.type.symptom}</p>
              </div>
            </div>

            {emergency.phase === 'alert' && (
              <button onClick={startCPR} className="w-full py-4 bg-red-500 text-white text-xl font-bold rounded-xl hover:bg-red-600">
                {emergency.type.needsCPR ? '💓 胸骨圧迫を開始!' : '🆘 処置を開始!'}
              </button>
            )}

            {emergency.phase === 'cpr' && (
              <div>
                <div className="mb-4">
                  <p className="text-center font-bold mb-2">強く早く30回押してください!</p>
                  <div className="text-4xl font-bold text-center text-blue-600 mb-2">{compressions} / 30</div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-blue-500 h-4 rounded-full" style={{width: `${(compressions/30)*100}%`}}></div>
                  </div>
                </div>
                <button onClick={compress} className="w-full py-8 bg-blue-500 text-white text-2xl font-bold rounded-xl hover:bg-blue-600">
                  👐 圧迫!
                </button>
              </div>
            )}

            {emergency.phase === 'aed' && (
              <div>
                <div className="mb-4">
                  <p className="text-center font-bold mb-2">AEDを使用してください!</p>
                  {!installations.includes(emergency.location) && (
                    <p className="text-red-600 text-center mb-2">⚠️ この場所にAEDがありません!</p>
                  )}
                </div>
                <button onClick={useAED} className="w-full py-8 bg-green-500 text-white text-2xl font-bold rounded-xl hover:bg-green-600">
                  ⚡ AED使用!
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AEDGame;
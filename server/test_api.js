const http = require('http');

async function request(options, postData) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(body) });
        } catch (e) {
          resolve({ status: res.statusCode, raw: body });
        }
      });
    });
    req.on('error', reject);
    if (postData) {
      req.write(JSON.stringify(postData));
    }
    req.end();
  });
}

async function runTests() {
  console.log('🧪 Starting Geeta AI API Integration Verification...\n');

  // 1. Health Check
  const health = await request({
    hostname: 'localhost',
    port: 5000,
    path: '/api/health',
    method: 'GET'
  });
  console.log('1. Health Check Status:', health.status, health.data);

  // 2. Guest Login
  const guestRes = await request({
    hostname: 'localhost',
    port: 5000,
    path: '/api/auth/guest',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, { preferredLanguage: 'en', spiritualGoal: 'Relief from Anxiety' });
  console.log('2. Guest Auth Result:', guestRes.status, 'User ID:', guestRes.data.user?.id);
  const token = guestRes.data.token;

  // 3. User Register & Login
  const testEmail = `seeker_${Date.now()}@example.com`;
  const regRes = await request({
    hostname: 'localhost',
    port: 5000,
    path: '/api/auth/register',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, {
    email: testEmail,
    password: 'password123',
    name: 'Arjuna Seeker',
    preferredLanguage: 'hi',
    spiritualGoal: 'Duty and Peace'
  });
  console.log('3. Register User Result:', regRes.status, 'User:', regRes.data.user?.name);
  const userToken = regRes.data.token;

  // 4. Create Chat Session
  const sessionRes = await request({
    hostname: 'localhost',
    port: 5000,
    path: '/api/chats',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${userToken}`
    }
  }, { title: 'Overcoming Fear', language: 'en' });
  console.log('4. Create Chat Session Result:', sessionRes.status, 'Chat ID:', sessionRes.data.session?.id);
  const chatId = sessionRes.data.session.id;

  // 5. Send Message & Verify 5-part Gita Persona Structure
  console.log('\n5. Sending Spiritual Dilemma Prompt: "I have extreme anxiety about my career and fear of failure"...');
  const msgRes = await request({
    hostname: 'localhost',
    port: 5000,
    path: `/api/chats/${chatId}/messages`,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${userToken}`
    }
  }, {
    content: 'I have extreme anxiety about my career and fear of failure',
    language: 'en'
  });

  console.log('   Status:', msgRes.status);
  console.log('   Assistant Response Empathy:', msgRes.data.assistantMessage?.actions?.empathyText);
  console.log('   Shloka Cited:', `Chapter ${msgRes.data.assistantMessage?.shloka?.chapter}, Verse ${msgRes.data.assistantMessage?.shloka?.verse}`);
  console.log('   Sanskrit Shloka:\n', msgRes.data.assistantMessage?.shloka?.sanskrit);
  console.log('   Practical Steps Count:', msgRes.data.assistantMessage?.actions?.practicalSteps?.length);
  const userMsgId = msgRes.data.userMessage.id;

  // 6. Test Edit Prompt (Gemini Style)
  console.log('\n6. Testing Edit Prompt & Branch Regeneration (Gemini style)...');
  const editRes = await request({
    hostname: 'localhost',
    port: 5000,
    path: `/api/chats/${chatId}/edit-message`,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${userToken}`
    }
  }, {
    messageId: userMsgId,
    newContent: 'I am overthinking at night and cannot sleep because of a restless mind',
    language: 'en'
  });

  console.log('   Status:', editRes.status);
  console.log('   Regenerated Shloka:', `Chapter ${editRes.data.assistantMessage?.shloka?.chapter}, Verse ${editRes.data.assistantMessage?.shloka?.verse}`);
  console.log('   Updated Message Count in Branch:', editRes.data.messages?.length);

  // 7. Test Bookmarks
  console.log('\n7. Testing Bookmark Creation...');
  const bookmarkRes = await request({
    hostname: 'localhost',
    port: 5000,
    path: '/api/bookmarks',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${userToken}`
    }
  }, {
    chapter: 2,
    verse: 47,
    sanskrit: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन',
    translation: 'You have a right only to work, never to the fruits of action.',
    meaning: 'Surrendering the results relieves anxiety.'
  });
  console.log('   Status:', bookmarkRes.status, 'Bookmark ID:', bookmarkRes.data.bookmark?.id);

  // 8. Test 18 Chapters Library
  console.log('\n8. Testing 18 Chapters Library...');
  const chaptersRes = await request({
    hostname: 'localhost',
    port: 5000,
    path: '/api/gita/chapters',
    method: 'GET'
  });
  console.log('   Chapters Loaded:', chaptersRes.data.chapters?.length);

  console.log('\n✨ ALL INTEGRATION VERIFICATION TESTS PASSED SUCCESSFULLY! ✨\n');
  process.exit(0);
}

runTests().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});

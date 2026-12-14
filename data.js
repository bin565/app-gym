// ===== THƯ VIỆN BÀI TẬP =====
// imgs: số khung hình (2 = ảnh bắt đầu/kết thúc, app sẽ đổi qua lại như ảnh động)
const EX = {
  warmup: { name: 'Warm-up', vn: 'Khởi động', imgs: 2, cues: ['5 phút đạp xe nhẹ', 'Xoay khớp vai, hông, gối, cổ chân', '10 Air Squat + 10 Push-up nhẹ để làm nóng'] },
  back_squat: { name: 'Barbell Back Squat', vn: 'Squat thanh đòn sau vai', imgs: 2, cues: ['Thanh đòn đặt trên cơ thang, chân rộng bằng vai', 'Hít sâu, gồng bụng, đẩy hông ra sau và hạ xuống tới khi đùi song song sàn', 'Đẩy gót chân đứng lên, gối hướng theo mũi chân'] },
  front_squat: { name: 'Barbell Front Squat', vn: 'Squat thanh đòn trước ngực', imgs: 2, cues: ['Thanh đòn tựa trên vai trước, khuỷu tay nâng cao', 'Giữ thân thẳng đứng, hạ sâu', 'Đứng lên bằng gót chân, không để khuỷu tay rơi xuống'] },
  db_bench: { name: 'Dumbbell Bench Press', vn: 'Đẩy ngực tạ đơn ghế phẳng', imgs: 2, cues: ['Nằm trên ghế, ép bả vai, chân vững trên sàn', 'Hạ tạ chậm xuống ngang ngực, khuỷu tay khoảng 45°', 'Đẩy tạ lên và hơi chụm vào nhau'] },
  bb_bench: { name: 'Barbell Bench Press', vn: 'Đẩy ngực thanh đòn', imgs: 2, cues: ['Nắm rộng hơn vai một chút, ép bả vai', 'Hạ thanh đòn chạm nhẹ giữa ngực', 'Đẩy lên thẳng tay, không nảy thanh đòn khỏi ngực. Nhờ người hỗ trợ khi tạ nặng'] },
  incline_db: { name: 'Incline Dumbbell Press', vn: 'Đẩy ngực tạ đơn ghế dốc', imgs: 2, cues: ['Ghế dốc 30–45°', 'Hạ tạ xuống ngang ngực trên', 'Đẩy lên, không khóa cứng khuỷu tay'] },
  bb_row: { name: 'Barbell Bent-Over Row', vn: 'Kéo thanh đòn gập người', imgs: 2, cues: ['Gập người ~45°, lưng thẳng, gối hơi chùng', 'Kéo thanh đòn về rốn, ép bả vai', 'Hạ xuống có kiểm soát'] },
  rev_row: { name: 'Reverse-Grip Barbell Row', vn: 'Kéo thanh đòn nắm ngửa', imgs: 2, cues: ['Nắm ngửa bàn tay, gập người ~45°', 'Kéo về bụng dưới, khuỷu tay sát người', 'Hạ chậm 3 giây'] },
  db_row: { name: 'One-Arm Dumbbell Row', vn: 'Kéo tạ đơn một tay', imgs: 2, cues: ['Một tay và một gối chống lên ghế, lưng phẳng', 'Kéo tạ về hông, khuỷu tay sát thân', 'Hạ chậm, làm đủ rep rồi đổi tay'] },
  deadlift: { name: 'Barbell Deadlift', vn: 'Deadlift thanh đòn', imgs: 2, cues: ['Thanh đòn sát ống chân, chân rộng bằng hông', 'Lưng thẳng, ngực mở, gồng bụng trước khi kéo', 'Đẩy sàn đứng lên, thanh đòn đi sát người, khóa hông ở trên'] },
  rdl: { name: 'Romanian Deadlift', vn: 'Deadlift kiểu Romania', imgs: 2, cues: ['Đứng cầm thanh đòn, gối hơi chùng', 'Đẩy hông ra sau, hạ thanh đòn dọc đùi tới dưới gối', 'Cảm nhận căng đùi sau, đẩy hông về trước đứng lên'] },
  ohp: { name: 'Overhead Press', vn: 'Đẩy thanh đòn qua đầu', imgs: 2, cues: ['Thanh đòn trên vai trước, gồng bụng và mông', 'Đẩy thẳng lên, đầu lùi nhẹ cho thanh đòn đi qua', 'Khóa tay trên đầu rồi hạ có kiểm soát'] },
  push_press: { name: 'Push Press', vn: 'Đẩy qua đầu có nhún chân', imgs: 2, cues: ['Nhún gối nhẹ (không ngồi sâu)', 'Bật chân và đẩy thanh đòn lên qua đầu', 'Hạ thanh đòn về vai, lặp lại'] },
  pullup: { name: 'Pull-up', vn: 'Hít xà nắm sấp', imgs: 2, cues: ['Nắm sấp rộng hơn vai', 'Kéo người lên tới khi cằm qua xà', 'Hạ hết tay, không đung đưa', 'Tháng 2: nhiều hiệp ít rep (2–3 rep), dừng khi còn sức làm thêm 1–2 rep'] },
  chinup: { name: 'Chin-up', vn: 'Hít xà nắm ngửa', imgs: 2, cues: ['Nắm ngửa rộng bằng vai', 'Kéo ngực về phía xà', 'Hạ chậm hết tay', 'Tháng 2: nhiều hiệp ít rep (2–3 rep), không tập tới kiệt sức'] },
  bb_thruster: { name: 'Barbell Squat Clean Thruster', vn: 'Giật thanh đòn + squat + đẩy qua đầu', imgs: 2, cues: ['Giật thanh đòn từ đùi lên vai và ngồi squat', 'Đứng lên mạnh và dùng lực đó đẩy thanh đòn qua đầu', 'Hạ về vai rồi về đùi, lặp lại'] },
  db_thruster: { name: 'Dumbbell Thruster', vn: 'Squat + đẩy tạ đơn qua đầu', imgs: 2, cues: ['Hai tạ đơn trên vai', 'Ngồi squat sâu', 'Đứng lên và đẩy tạ qua đầu trong một động tác (ảnh dùng tạ chuông)'] },
  db_swing: { name: 'Dumbbell Swing', vn: 'Vung tạ đơn', imgs: 2, cues: ['Hai tay cầm một đầu tạ đơn, gập hông', 'Bật hông về trước để vung tạ lên ngang vai', 'Lực từ hông, không kéo bằng tay (ảnh dùng tạ chuông, làm tương tự với tạ đơn)'] },
  db_push_press: { name: 'Dumbbell Push Press', vn: 'Đẩy tạ đơn qua đầu có nhún', imgs: 2, cues: ['Hai tạ đơn trên vai', 'Nhún gối nhẹ rồi bật lên đẩy tạ qua đầu', 'Hạ về vai'] },
  db_snatch: { name: 'Dumbbell Snatch', vn: 'Giật tạ đơn một tay', imgs: 2, cues: ['Tạ giữa hai chân, gập hông', 'Bật hông, kéo tạ sát người và đấm thẳng lên trời', 'Đổi tay sau mỗi rep (ảnh minh họa dùng tạ chuông, làm tương tự với tạ đơn)'] },
  db_lunge: { name: 'Dumbbell Lunge', vn: 'Bước chùng chân tạ đơn', imgs: 2, cues: ['Cầm 2 tạ đơn hai bên', 'Bước dài về trước, hạ gối sau gần chạm sàn', 'Đẩy về vị trí đứng, đổi chân'] },
  db_rev_lunge: { name: 'Dumbbell Reverse Lunge', vn: 'Bước lùi chùng chân tạ đơn', imgs: 2, cues: ['Cầm 2 tạ đơn', 'Bước lùi về sau, hạ gối sau', 'Đẩy chân trước đứng lên'] },
  goblet: { name: 'Goblet Squat', vn: 'Squat ôm tạ trước ngực', imgs: 2, cues: ['Ôm 1 tạ đơn dọc trước ngực', 'Ngồi sâu, khuỷu tay vào trong gối', 'Đứng lên giữ ngực thẳng (ảnh dùng tạ chuông)'] },
  burpee: { name: 'Burpee', vn: 'Burpee', imgs: 2, cues: ['Ngồi xuống, chống tay, bật chân ra sau', 'Hít đất 1 cái', 'Thu chân, bật nhảy vỗ tay trên đầu'] },
  air_squat: { name: 'Air Squat', vn: 'Squat không tạ tốc độ cao', imgs: 2, cues: ['Chân rộng bằng vai, tay đưa ra trước', 'Ngồi sâu dưới song song', 'Đứng lên nhanh, giữ nhịp đều'] },
  pushup: { name: 'Push-up', vn: 'Hít đất', imgs: 2, cues: ['Người thẳng từ đầu tới gót', 'Hạ ngực gần chạm sàn', 'Đẩy lên, chia nhỏ khi mệt'] },
  pushup_fe: { name: 'Feet-Elevated Push-up', vn: 'Hít đất gác chân', imgs: 2, cues: ['Chân gác lên ghế', 'Hạ ngực sát sàn', 'Đẩy lên, giữ bụng chặt'] },
  db_deadlift: { name: 'Dumbbell Deadlift', vn: 'Deadlift tạ đơn', imgs: 2, cues: ['Hai tạ đơn trước đùi', 'Đẩy hông ra sau, hạ tạ dọc chân', 'Đứng thẳng, ép mông'] },
  knee_elbow: { name: 'Knee-to-Elbow / Hanging Leg Raise', vn: 'Treo xà gập bụng', imgs: 2, cues: ['Treo người trên xà', 'Gập bụng đưa gối chạm khuỷu tay (hoặc nâng chân)', 'Hạ có kiểm soát, hạn chế đung đưa'] },
  situp: { name: 'Sit-up', vn: 'Gập bụng', imgs: 2, cues: ['Nằm ngửa, gập gối', 'Cuộn người ngồi dậy', 'Hạ chậm xuống'] },
  jump_lunge: { name: 'Jumping Lunge', vn: 'Bật nhảy đổi chân', imgs: 2, cues: ['Tư thế chùng chân', 'Bật nhảy đổi chân trên không', 'Tiếp đất nhẹ nhàng. Đếm mỗi chân'] },
  jump_squat: { name: 'Jump Squat', vn: 'Squat bật nhảy', imgs: 2, cues: ['Ngồi xuống ngang squat', 'Bật nhảy hết sức', 'Tiếp đất mềm, ngồi tiếp'] },
  db_clean_press: { name: 'Dumbbell Clean & Press', vn: 'Giật tạ đơn lên vai + đẩy', imgs: 2, cues: ['Tạ đơn từ sàn', 'Giật lên vai, ngồi đón tạ', 'Đứng lên đẩy qua đầu'] },
  db_hang_clean: { name: 'Dumbbell Hang Clean', vn: 'Giật tạ đơn từ đùi lên vai', imgs: 2, cues: ['Tạ ngang đùi', 'Bật hông, kéo tạ lên vai', 'Đón tạ với gối hơi chùng'] },
  plank: { name: 'Plank', vn: 'Plank', imgs: 2, cues: ['Chống khuỷu tay, người thẳng', 'Gồng bụng và mông', 'Giữ 30 giây mỗi hiệp'] },
  inverted_row: { name: 'Inverted Row', vn: 'Kéo người dưới thanh đòn', imgs: 2, cues: ['Thanh đòn đặt ở khung tạ ngang hông', 'Nằm dưới, nắm thanh, người thẳng', 'Kéo ngực chạm thanh đòn'] },
  mountain: { name: 'Mountain Climber', vn: 'Leo núi', imgs: 2, cues: ['Tư thế hít đất', 'Đưa gối luân phiên về ngực thật nhanh', 'Giữ hông thấp'] },
  farmer: { name: "Farmer's Walk", vn: 'Xách tạ đi bộ', imgs: 2, cues: ['Cầm 2 tạ đơn nặng', 'Đi thẳng lưng, vai mở', 'Đi khoảng 40m mỗi hiệp'] },
  bike: { name: 'Stationary Bike', vn: 'Đạp xe', imgs: 2, cues: ['Chỉnh yên ngang hông', 'Giữ nhịp đều'] },
  run: { name: 'Treadmill Run', vn: 'Chạy bộ máy', imgs: 2, cues: ['Bước ngắn, tiếp đất giữa bàn chân', 'Thở đều'] },
  walk: { name: 'Treadmill Walk', vn: 'Đi bộ máy', imgs: 2, cues: ['Đi nhanh, vung tay tự nhiên'] },
  // ----- Bài mới tháng 2 -----
  neg_pullup: { name: 'Negative Pull-up', vn: 'Hít xà hạ chậm', imgs: 2, cues: ['Nhảy hoặc bước lên ghế để cằm qua xà (không cần kéo lên)', 'Hạ người thật chậm 4–5 giây tới khi thẳng tay', 'Thả xuống, bước lên lại. Đây là cách nhanh nhất để tăng số rep hít xà'] },
  scap_pullup: { name: 'Scapular Pull-up', vn: 'Treo xà kéo bả vai', imgs: 2, cues: ['Treo thẳng tay trên xà', 'Không gập tay, chỉ kéo bả vai xuống và ra sau để người nhích lên vài cm', 'Giữ 1 giây rồi thả lỏng. Giúp vai khỏe để hít xà tốt hơn'] },
  lat_pulldown: { name: 'Lat Pulldown', vn: 'Kéo xô máy', imgs: 2, cues: ['Nắm rộng hơn vai, ngồi chặn đùi', 'Kéo thanh xuống ngực trên, ép bả vai xuống', 'Thả lên chậm. Bài bổ trợ cho hít xà'] },
  split_squat: { name: 'Bulgarian Split Squat', vn: 'Chùng chân sau gác ghế', imgs: 2, cues: ['Cầm 2 tạ đơn, mu bàn chân sau gác lên ghế', 'Hạ thẳng xuống tới khi đùi trước song song sàn', 'Đẩy gót chân trước đứng lên. Làm hết rep rồi đổi chân'] },
  hip_thrust: { name: 'Barbell Hip Thrust', vn: 'Đẩy hông thanh đòn', imgs: 2, cues: ['Lưng trên tựa mép ghế, thanh đòn đặt ngang hông (lót khăn)', 'Đẩy hông lên tới khi người thẳng từ vai tới gối', 'Ép mông 1 giây ở trên, hạ chậm'] },
  arnold: { name: 'Arnold Press', vn: 'Đẩy vai Arnold', imgs: 2, cues: ['Ngồi, tạ đơn trước mặt, lòng bàn tay hướng vào người', 'Vừa đẩy lên vừa xoay cổ tay ra ngoài', 'Hạ về và xoay ngược lại'] },
  lateral_raise: { name: 'Lateral Raise', vn: 'Nâng tạ đơn sang ngang', imgs: 2, cues: ['Đứng, tạ đơn nhẹ hai bên', 'Nâng tay sang ngang tới ngang vai, khuỷu hơi cong', 'Hạ chậm, không vung người'] },
  step_up: { name: 'Dumbbell Step-up', vn: 'Bước lên ghế tạ đơn', imgs: 2, cues: ['Cầm 2 tạ đơn, đặt cả bàn chân lên ghế', 'Đẩy chân trên đứng thẳng lên ghế, chân dưới không bật', 'Bước xuống chậm. Làm hết rep rồi đổi chân'] },
  sumo_dl: { name: 'Sumo Deadlift', vn: 'Deadlift chân rộng', imgs: 2, cues: ['Chân rộng gấp đôi vai, mũi chân hướng ra ngoài', 'Nắm thanh giữa hai chân, lưng thẳng, ngực mở', 'Đẩy gối ra ngoài và đứng lên, khóa hông'] },
  hammer_curl: { name: 'Hammer Curl', vn: 'Cuốn tạ búa', imgs: 2, cues: ['Cầm tạ đơn, lòng bàn tay hướng vào nhau', 'Cuốn tạ lên, khuỷu tay giữ sát người', 'Hạ chậm, không vung'] },
  bench_dip: { name: 'Bench Dip', vn: 'Chống ghế tay sau', imgs: 2, cues: ['Hai tay chống mép ghế sau lưng, chân duỗi trước', 'Hạ người tới khi khuỷu tay gập 90°', 'Đẩy lên bằng cơ tay sau. Dễ quá thì gác chân lên ghế khác'] },
  reverse_fly: { name: 'Reverse Fly', vn: 'Mở tạ vai sau', imgs: 2, cues: ['Gập người, lưng thẳng, tạ đơn nhẹ', 'Dang tay sang hai bên, ép bả vai', 'Hạ chậm. Tốt cho tư thế và vai'] },
  russian_twist: { name: 'Russian Twist', vn: 'Xoay người gập bụng', imgs: 2, cues: ['Ngồi ngả người ~45°, chân co (nhấc chân lên nếu khỏe)', 'Xoay thân sang trái rồi sang phải', 'Có thể cầm tạ đơn nhẹ'] },
  dead_bug: { name: 'Dead Bug', vn: 'Bọ chết (giữ bụng)', imgs: 2, cues: ['Nằm ngửa, tay thẳng lên trời, gối co 90°', 'Duỗi tay trái và chân phải ra xa, lưng dưới luôn ép sàn', 'Về lại rồi đổi bên. Làm chậm'] },
  renegade: { name: 'Renegade Row', vn: 'Chống đẩy kéo tạ', imgs: 2, cues: ['Tư thế hít đất, hai tay nắm tạ đơn, chân rộng', 'Kéo một tạ về hông, giữ hông không xoay', 'Đặt xuống, đổi tay (ảnh dùng tạ chuông, làm tương tự với tạ đơn)'] },
  bb_clean_press: { name: 'Barbell Clean & Press', vn: 'Giật thanh đòn lên vai + đẩy', imgs: 2, cues: ['Thanh đòn từ sàn, lưng thẳng', 'Bật hông giật thanh lên vai, đón với gối hơi chùng', 'Đẩy thẳng lên qua đầu, hạ về vai rồi về sàn'] }
};

// MET (hệ số tiêu hao năng lượng) để ước tính calo
const MET = { warmup: 4, strength: 5, wod: 8, light: 4.5 };

// ===== LỊCH TẬP THÁNG 2 (20 BUỔI) =====
// Đổi so với tháng 1 (theo góp ý sau 1 tháng tập):
// - Hít xà / chin-up: max hiện tại ~5 rep nên KHÔNG xếp hiệp 5 rep nữa. Dùng nhiều hiệp 2–3 rep,
//   hít xà hạ chậm (negative), treo xà kéo bả vai, kéo xô và inverted row để tăng dần.
// - Các bài khác: chuyển sang 8–12 rep (bài chính 8–10, bài phụ 10–12); bài trong WOD 10 rep.
// - Giữ khung A→E và WOD kiểm tra buổi C (giống tháng 1 để so thời gian), thêm 16 bài mới.
const PLAN_NAME = 'Tháng 2';
function S(ex, sets, reps, w, opt = {}) { return Object.assign({ ex, sets, reps, w }, opt); }

function buildPlan() {
  const plan = [];
  const warm = { kind: 'warmup', ex: 'warmup', minutes: 6 };
  for (let wk = 1; wk <= 4; wk++) {
    const late = wk >= 3;                      // tuần 3–4 đổi biến thể bài chính
    const odd = wk % 2 === 1;                  // WOD xen kẽ tuần lẻ / tuần chẵn
    const step = (wk - 1) % 2;                 // +2,5kg ở tuần thứ 2 của mỗi cặp
    const p = (base) => base + step * 2.5;
    // Hít xà kiểu "nhiều hiệp ít rep": tổng 12 → 24 rep sau 4 tuần, mỗi hiệp chỉ 2–3 rep
    const ladder = [[6, 2], [6, 3], [7, 3], [8, 3]][wk - 1];
    const neg = [[4, 2], [4, 3], [5, 3], [5, 3]][wk - 1];

    // A — Squat & đẩy ngực
    plan.push({ type: 'A', week: wk, title: 'Squat & Đẩy ngực', tag: 'Nặng', blocks: [warm,
      { kind: 'strength', items: late
        ? [S('back_squat', 4, '8-10', p(50), { rest: 120 }), S('bb_bench', 4, '8-10', p(45)), S('pullup', ladder[0], ladder[1], 0, { rest: 75, note: 'Hiệp ít rep, nghỉ đủ. Còn sức thêm 1–2 rep thì dừng' }), S('lateral_raise', 3, '12-15', 6, { unit: 'kg/tay', rest: 60 })]
        : [S('back_squat', 4, '8-10', p(47.5), { rest: 120 }), S('db_bench', 4, '10-12', 16 + step * 2, { unit: 'kg/tay' }), S('pullup', ladder[0], ladder[1], 0, { rest: 75, note: 'Hiệp ít rep, nghỉ đủ. Còn sức thêm 1–2 rep thì dừng' }), S('lateral_raise', 3, '12-15', 5, { unit: 'kg/tay', rest: 60 })] },
      { kind: 'wod', format: 'AMRAP', minutes: 12, desc: 'Làm nhiều vòng nhất trong 12 phút', items: odd
        ? [S('db_thruster', 0, 10, 10, { unit: 'kg/tay' }), S('inverted_row', 0, 10, 0), S('russian_twist', 0, '10/bên', 0)]
        : [S('db_push_press', 0, 10, 12, { unit: 'kg/tay' }), S('renegade', 0, '10 (5/tay)', 10, { unit: 'kg/tay' }), S('db_swing', 0, 10, 16)] },
      { kind: 'cardio', ex: 'bike', minutes: 10, met: 7, desc: 'Đạp xe kháng lực trung bình' }
    ]});

    // B — Deadlift & vai
    plan.push({ type: 'B', week: wk, title: 'Deadlift & Vai', tag: 'Nặng', blocks: [warm,
      { kind: 'strength', items: late
        ? [S('sumo_dl', 4, '8', p(65), { rest: 150 }), S('push_press', 4, '8-10', p(32.5)), S('neg_pullup', neg[0], neg[1], 0, { rest: 90, note: 'Hạ chậm 4–5 giây mỗi rep' }), S('bench_dip', 3, '12', 0, { rest: 60 })]
        : [S('deadlift', 4, '6-8', p(65), { rest: 150, note: 'Tạ nặng vừa, giữ lưng thẳng' }), S('arnold', 4, '10-12', 12, { unit: 'kg/tay' }), S('neg_pullup', neg[0], neg[1], 0, { rest: 90, note: 'Hạ chậm 4–5 giây mỗi rep' }), S('hip_thrust', 3, '10-12', p(50), { rest: 75 })] },
      { kind: 'wod', format: 'EMOM', minutes: 12, desc: 'Mỗi phút bắt đầu bài mới, thời gian còn lại trong phút là nghỉ',
        odd: S('burpee', 0, 8, 0), even: odd ? S('db_lunge', 0, '6/chân', 12, { unit: 'kg/tay' }) : S('goblet', 0, 10, 20) },
      { kind: 'cardio', ex: 'walk', minutes: 10, met: 6, desc: 'Đi bộ/chạy nhẹ, độ dốc 3–5%' }
    ]});

    // C — Front squat & đẩy dốc + WOD kiểm tra (giữ nguyên như tháng 1 để so thời gian)
    plan.push({ type: 'C', week: wk, title: 'Front Squat & Đẩy dốc', tag: 'Vừa', blocks: [warm,
      { kind: 'strength', items: [
        S('front_squat', 4, '8-10', p(late ? 45 : 42.5), { rest: 120 }),
        S('incline_db', 4, '10-12', late ? 18 : 16, { unit: 'kg/tay' }),
        late ? S('rev_row', 4, '10-12', p(37.5), { note: 'Hạ chậm 3 giây' }) : S('bb_row', 4, '10-12', p(37.5), { note: 'Hạ chậm 3 giây' }),
        S('hammer_curl', 3, '10-12', 12, { unit: 'kg/tay', rest: 60 })] },
      { kind: 'wod', format: 'FORTIME', desc: '1 vòng, hoàn thành nhanh nhất có thể. Giống hệt tháng 1: so thời gian với tháng trước', items: [
        S('air_squat', 0, 50, 0), S('pushup', 0, 40, 0), S('db_deadlift', 0, 30, 12, { unit: 'kg/tay' }), S('knee_elbow', 0, 20, 0), S('burpee', 0, 10, 0)] },
      { kind: 'cardio', ex: 'bike', minutes: 10, met: 8.5, desc: 'Interval: 1 phút đạp hết sức / 1 phút đạp chậm' }
    ]});

    // D — Chân sau & toàn thân bùng nổ
    plan.push({ type: 'D', week: wk, title: 'RDL & Toàn thân bùng nổ', tag: 'Vừa', blocks: [warm,
      { kind: 'strength', items: [
        S('rdl', 4, '10', p(late ? 52.5 : 50), { rest: 120 }),
        late ? S('bb_clean_press', 4, '8', p(30)) : S('bb_thruster', 4, '8', p(27.5)),
        S('chinup', ladder[0] - 1, ladder[1], 0, { rest: 75, note: 'Hiệp ít rep, không kiệt sức' }),
        S('split_squat', 3, '10/chân', late ? 12 : 10, { unit: 'kg/tay', rest: 75 })] },
      { kind: 'wod', format: 'AMRAP', minutes: 12, desc: 'Làm nhiều vòng nhất trong 12 phút', items: odd
        ? [S('db_clean_press', 0, 10, 10, { unit: 'kg/tay' }), S('jump_lunge', 0, '10 (5/chân)', 0), S('situp', 0, 10, 0)]
        : [S('db_hang_clean', 0, 10, 12, { unit: 'kg/tay' }), S('jump_squat', 0, 10, 0), S('knee_elbow', 0, 10, 0)] },
      { kind: 'cardio', ex: 'walk', minutes: 12, met: 4.3, desc: 'Đi bộ nhanh 5,5–6 km/h để nhịp tim ổn định' }
    ]});

    // E — Buổi nhẹ + chạy dài (tuần 4: kiểm tra số rep hít xà tối đa)
    plan.push({ type: 'E', week: wk, title: 'Nhẹ toàn thân + Chạy dài', tag: 'Nhẹ', blocks: [warm,
      { kind: 'strength', light: true, items: (wk === 4 ? [S('pullup', 1, 'tối đa', 0, { rest: 120, note: 'KIỂM TRA: khởi động xong làm 1 hiệp nhiều nhất có thể, form chuẩn. Tháng trước: 5 rep' })] : []).concat(late
        ? [S('db_rev_lunge', 3, '12/chân', 12, { unit: 'kg/tay', rest: 60 }), S('pushup_fe', 3, '12-15', 0, { rest: 60 }), S('lat_pulldown', 3, '12', 45, { rest: 60 }), S('reverse_fly', 3, '15', 5, { unit: 'kg/tay', rest: 45 }), S('farmer', 3, '40m', 20, { unit: 'kg/tay', rest: 60 })]
        : [S('step_up', 3, '12/chân', 10, { unit: 'kg/tay', rest: 60 }), S('pushup', 3, '12-15', 0, { rest: 60 }), S('inverted_row', 3, '12', 0, { rest: 60 }), S('scap_pullup', 3, '8', 0, { rest: 45 }), S('dead_bug', 3, '10/bên', 0, { rest: 45 })]) },
      { kind: 'cardio', ex: 'run', minutes: 40, met: 6.5, desc: 'Chạy 20 phút 6 km/h → đi bộ 5 phút 3 km/h → chạy 15 phút. Mệt thì rút ngắn' }
    ]});
  }
  plan.forEach((s, i) => { s.no = i + 1; s.id = 'm2s' + (i + 1); });
  return plan;
}
const PLAN = buildPlan();

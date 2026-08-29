import { CurriculumTopic } from '../types';

export const CURRICULUM_DATA: CurriculumTopic[] = [
  // ===================== GRADE 6 (TIẾNG ANH 6 THCS) =====================
  {
    id: 'g6-unit-1',
    grade: 6,
    semester: 'semester_1',
    name: 'Unit 1: My New School (Trường học mới của tôi)',
    category: 'Từ vựng & Ngữ pháp (Language Focus)',
    units: [
      {
        name: 'Vocabulary: School things, subjects and school activities',
        learningOutcomes: {
          nb: ['Nhận biết và gọi tên các đồ dùng học tập: calculator, pencil sharpener, compass, textbook, school bag, uniform.', 'Nhận biết từ vựng về các môn học và hoạt động: science, history, english, maths, physical education, judo, football.'],
          th: ['Sử dụng chính xác các kết hợp từ phổ biến: do homework / do judo, have breakfast / have english, play football / play music, study maths.'],
          vd: ['Viết đoạn văn ngắn giới thiệu về trường học mới, các môn học yêu thích và thời khóa biểu hàng tuần.'],
          vdc: ['Thuyết trình và so sánh sự khác biệt giữa trường học truyền thống và trường học bán trú / nội trú hiện đại.']
        }
      },
      {
        name: 'Grammar: The Present Simple Tense & Adverbs of Frequency',
        learningOutcomes: {
          nb: ['Nhận biết cấu trúc thì Hiện tại đơn với động từ to be và động từ thường ở thể khẳng định, phủ định, nghi vấn.', 'Nhận biết các trạng từ chỉ tần suất: always, usually, often, sometimes, rarely, never.'],
          th: ['Chia đúng động từ ở ngôi thứ ba số ít (thêm -s / -es).', 'Đặt trạng từ chỉ tần suất đúng vị trí trong câu (trước động từ thường, sau to be).'],
          vd: ['Vận dụng thì hiện tại đơn để mô tả các thói quen học tập, sinh hoạt hàng ngày của bản thân và bạn bè.'],
          vdc: ['Sửa lỗi sai ngữ pháp phức hợp trong đoạn văn miêu tả lịch trình sinh hoạt học đường.']
        }
      },
      {
        name: 'Pronunciation: Sounds /ɑː/ and /ʌ/',
        learningOutcomes: {
          nb: ['Nhận biết sự khác biệt giữa âm dài /ɑː/ (như trong smart, star, farm) và âm ngắn /ʌ/ (như trong subject, club, rubber).'],
          th: ['Phân loại đúng các từ chứa âm /ɑː/ và /ʌ/ trong danh sách từ vựng Unit 1.'],
          vd: ['Phát âm chuẩn xác các cặp từ tối thiểu (minimal pairs) trong ngữ cảnh câu hoàn chỉnh.'],
          vdc: ['Nhận diện quy tắc chính tả tạo nên các nguyên âm /ɑː/ và /ʌ/ trong từ vựng mở rộng.']
        }
      }
    ]
  },
  {
    id: 'g6-unit-2',
    grade: 6,
    semester: 'semester_1',
    name: 'Unit 2: My House (Ngôi nhà của tôi)',
    category: 'Từ vựng & Ngữ pháp (Language Focus)',
    units: [
      {
        name: 'Vocabulary: Types of houses, rooms, furniture & appliances',
        learningOutcomes: {
          nb: ['Nhận biết từ vựng các kiểu nhà: town house, country house, flat / apartment, villa, stilt house.', 'Nhận biết tên các phòng và đồ đạc: living room, kitchen, bedroom, hall, attic, microwave, dishwasher, chest of drawers, wardrobe.'],
          th: ['Mô tả vị trí các đồ dùng gia dụng trong phòng sử dụng giới từ chỉ nơi chốn (in, on, behind, in front of, between, next to, under).'],
          vd: ['Viết một đoạn văn (40-50 từ) mô tả căn phòng yêu thích hoặc ngôi nhà mơ ước.'],
          vdc: ['Thiết kế sơ đồ ngôi nhà lý tưởng kèm bài thuyết minh tiếng Anh chi tiết.']
        }
      },
      {
        name: 'Grammar: Possessive Case & There is / There are',
        learningOutcomes: {
          nb: ['Nhận biết cách sử dụng Sở hữu cách (\'s) cho danh từ số ít (Nam\'s room, my mother\'s bag).', 'Nhận biết cấu trúc There is (danh từ số ít/không đếm được) và There are (danh từ số nhiều).'],
          th: ['Phân biệt giữa Sở hữu cách (\'s) và dạng viết tắt của \'is\' hoặc \'has\'.', 'Chuyển đổi câu giữa cấu trúc \'There is/are...\' và \'have/has...\'.'],
          vd: ['Đặt câu hỏi và trả lời về số lượng đồ vật trong nhà: How many bedrooms are there in your house?'],
          vdc: ['Sử dụng linh hoạt cấu trúc sở hữu và miêu tả không gian để viết bài giới thiệu nhà ở cho khách quốc tế.']
        }
      },
      {
        name: 'Pronunciation: Final sounds /s/ and /z/',
        learningOutcomes: {
          nb: ['Nhận biết quy tắc phát âm đuôi danh từ số nhiều / động từ chia ngôi 3 số ít: /s/ và /z/.'],
          th: ['Phân biệt từ kết thúc bằng âm vô thanh /s/ (lamps, sinks, flats) và âm hữu thanh /z/ (beds, chairs, rooms, villas).'],
          vd: ['Đọc chuẩn xác ngữ điệu và phát âm đuôi khi đọc bài khóa mô tả nhà cửa.'],
          vdc: ['Nhận diện các trường hợp ngoại lệ phát âm phụ âm cuối trong bài kiểm tra trắc nghiệm ngữ âm.']
        }
      }
    ]
  },
  {
    id: 'g6-unit-3',
    grade: 6,
    semester: 'semester_1',
    name: 'Unit 3: My Friends (Những người bạn của tôi)',
    category: 'Từ vựng & Ngữ pháp (Language Focus)',
    units: [
      {
        name: 'Vocabulary: Body parts, appearance & personality adjectives',
        learningOutcomes: {
          nb: ['Nhận biết tính từ chỉ ngoại hình: tall, short, slim, chubby, blond hair, round face, blue eyes.', 'Nhận biết tính từ chỉ tính cách: confident, creative, caring, hard-working, kind, friendly, funny, clever.'],
          th: ['Kết hợp đúng động từ \'have/has\' cho bộ phận cơ thể (He has brown hair) và \'be\' cho tính từ ngoại hình/tính cách (She is kind).'],
          vd: ['Viết đoạn văn ngắn miêu tả ngoại hình và tính cách của người bạn thân nhất.'],
          vdc: ['Phân tích hành vi nhân vật trong câu chuyện học đường để rút ra tính từ chỉ tính cách phù hợp.']
        }
      },
      {
        name: 'Grammar: The Present Continuous Tense',
        learningOutcomes: {
          nb: ['Nhận biết cấu trúc thì Hiện tại tiếp diễn: S + am/is/are + V-ing và dấu hiệu nhận biết: now, at the moment, at present, Look!, Listen!.'],
          th: ['Áp dụng quy tắc thêm đuôi -ing (gấp đôi phụ âm, bỏ e, biến ie thành y).', 'Sử dụng thì Hiện tại tiếp diễn để diễn tả kế hoạch/dự định tương lai đã sắp xếp.'],
          vd: ['Phân biệt cách dùng giữa Hiện tại đơn (thói quen) và Hiện tại tiếp diễn (hành động đang xảy ra).'],
          vdc: ['Viết nhật ký hoặc thư điện tử kể về các hoạt động đang diễn ra tại buổi cắm trại dã ngoại.']
        }
      },
      {
        name: 'Pronunciation: Sounds /p/ and /b/',
        learningOutcomes: {
          nb: ['Nhận diện cặp phụ âm bật hơi vô thanh /p/ (pen, picnic, patient) và hữu thanh /b/ (book, blonde, busy).'],
          th: ['Phát âm chính xác các từ chứa /p/ và /b/ trong câu và đoạn văn ngắn.'],
          vd: ['Tìm từ có phần gạch chân phát âm khác biệt liên quan đến âm /p/ và /b/.'],
          vdc: ['Luyện ngữ âm nhịp điệu (tongue twister) với các âm môi /p/ và /b/.']
        }
      }
    ]
  },
  {
    id: 'g6-unit-4',
    grade: 6,
    semester: 'semester_1',
    name: 'Unit 4: My Neighbourhood (Khu phố của tôi)',
    category: 'Từ vựng & Ngữ pháp (Language Focus)',
    units: [
      {
        name: 'Vocabulary: Places in a neighbourhood and directions',
        learningOutcomes: {
          nb: ['Nhận biết tên các địa điểm công cộng: square, art gallery, temple, railway station, pharmacy, supermarket, cinema, park.'],
          th: ['Hiểu và sử dụng các cụm từ chỉ hướng: turn left, turn right, go straight, cross the road, take the second turning on the left.'],
          vd: ['Đọc bản đồ và viết đoạn văn chỉ đường đi từ trường học đến viện bảo tàng hoặc rạp chiếu phim.'],
          vdc: ['Đóng vai hướng dẫn du khách tham quan và giới thiệu các địa điểm nổi tiếng trong khu phố.']
        }
      },
      {
        name: 'Grammar: Comparative Adjectives (Tính từ so sánh hơn)',
        learningOutcomes: {
          nb: ['Nhận biết cấu trúc so sánh hơn của tính từ ngắn (1 âm tiết): S1 + be + adj-er + than + S2.'],
          th: ['Nắm vững quy tắc biến đổi tính từ: large -> larger, big -> bigger, noisy -> noisier, và bất quy tắc: good -> better, bad -> worse.'],
          vd: ['Viết lại câu so sánh giữa cuộc sống ở nông thôn và thành phố (The countryside is quieter than the city).'],
          vdc: ['So sánh đa chiều về chi phí, không gian sống, dịch vụ tiện ích của hai khu đô thị.']
        }
      },
      {
        name: 'Pronunciation: Sounds /iː/ and /ɪ/',
        learningOutcomes: {
          nb: ['Nhận biết âm nguyên âm dài /iː/ (peaceful, convenient, cheap) và âm ngắn /ɪ/ (historic, noisy, village).'],
          th: ['Phân biệt các cặp từ: heat/hit, reach/rich, leave/live, sheep/ship.'],
          vd: ['Chọn từ có cách phát âm khác biệt trong các câu hỏi trắc nghiệm ngữ âm.'],
          vdc: ['Đọc chuẩn ngữ điệu câu có chứa nhiều âm /iː/ và /ɪ/.']
        }
      }
    ]
  },
  {
    id: 'g6-unit-5',
    grade: 6,
    semester: 'semester_1',
    name: 'Unit 5: Natural Wonders of Viet Nam (Kỳ quan thiên nhiên Việt Nam)',
    category: 'Từ vựng & Ngữ pháp (Language Focus)',
    units: [
      {
        name: 'Vocabulary: Nature, landscape & travel items',
        learningOutcomes: {
          nb: ['Nhận biết từ vựng danh lam thắng cảnh: waterfall, desert, cave, island, mountain, river, rainforest, bay, valley.', 'Nhận biết đồ dùng du lịch/dã ngoại: sleeping bag, suncream, plaster, painkiller, scissors, compass, torch, backpack.'],
          th: ['Hiểu ý nghĩa và giải thích lý do cần mang theo các vật dụng khi đi thám hiểm kỳ quan thiên nhiên.'],
          vd: ['Viết đoạn văn ngắn (50 từ) giới thiệu về một kỳ quan thiên nhiên nổi tiếng (Ha Long Bay, Phong Nha Cave, Son Doong, Fansipan).'],
          vdc: ['Đề xuất cẩm nang du lịch an toàn và bảo vệ môi trường sinh thái cho du khách khám phá hang động.']
        }
      },
      {
        name: 'Grammar: Countable/Uncountable Nouns & Modal Verb \'Must / Mustn\'t\'',
        learningOutcomes: {
          nb: ['Nhận biết danh từ đếm được (island, cave) và không đếm được (water, suncream, luggage).', 'Nhận biết cấu trúc động từ khuyết thiếu: S + must + V (phải làm) và S + mustn\'t + V (cấm làm).'],
          th: ['Sử dụng đúng các lượng từ: some, any, a lot of / lots of với danh từ đếm được và không đếm được.', 'Phân biệt giữa lời khuyên và quy định bắt buộc / lệnh cấm.'],
          vd: ['Viết nội quy bảo vệ khu bảo tồn thiên nhiên sử dụng \'must\' và \'mustn\'t\'.'],
          vdc: ['Sửa lỗi sai trong câu liên quan đến lượng từ và danh từ không đếm được.']
        }
      },
      {
        name: 'Pronunciation: Sounds /t/ and /d/',
        learningOutcomes: {
          nb: ['Nhận biết phụ âm vô thanh /t/ (plaster, desert, forest) và phụ âm hữu thanh /d/ (island, wonder, guide).'],
          th: ['Phát âm chính xác các âm cuối /t/ và /d/ trong các danh từ chỉ địa danh và hành trang du lịch.'],
          vd: ['Nhận diện từ có âm phát âm khác trong đề thi trắc nghiệm.'],
          vdc: ['Đọc lưu loát đoạn văn hướng dẫn viên du lịch với phát âm chuẩn xác.']
        }
      }
    ]
  },
  {
    id: 'g6-unit-6',
    grade: 6,
    semester: 'semester_1',
    name: 'Unit 6: Our Tet Holiday (Ngày Tết của chúng em)',
    category: 'Từ vựng & Ngữ pháp (Language Focus)',
    units: [
      {
        name: 'Vocabulary: Tet things, traditional food & activities',
        learningOutcomes: {
          nb: ['Nhận biết từ vựng phong tục Tết: banh chung, peach blossoms, apricot blossoms, lucky money, calendar, fireworks, pagoda.', 'Nhận biết các hoạt động: clean the house, decorate the room, visit relatives, make a wish, wear new clothes.'],
          th: ['Hiểu và kết hợp từ: give lucky money, break things, ask for lucky money, do first footing.'],
          vd: ['Viết đoạn văn (40-50 từ) kể về những việc gia đình em làm để chuẩn bị đón Tết cổ truyền.'],
          vdc: ['So sánh nét tương đồng và khác biệt giữa Tết Nguyên Đán Việt Nam và lễ hội mừng năm mới của các quốc gia châu Á (Hàn Quốc, Trung Quốc, Nhật Bản).']
        }
      },
      {
        name: 'Grammar: Modal Verb \'Should / Shouldn\'t\' & \'Some / Any\'',
        learningOutcomes: {
          nb: ['Nhận biết cấu trúc đưa ra lời khuyên: S + should / shouldn\'t + V(nguyên thể).', 'Nhận biết vị trí của \'some\' (câu khẳng định) và \'any\' (câu phủ định, nghi vấn).'],
          th: ['Vận dụng \'should/shouldn\'t\' để nói về những điều nên và không nên làm vào dịp Tết (You shouldn\'t sweep the floor on the first day of Tet).'],
          vd: ['Viết lại câu sử dụng \'should / shouldn\'t\' tương đương với \'It is a good idea to...\' hoặc \'Don\'t...\'.'],
          vdc: ['Xây dựng bộ quy tắc ứng xử văn minh trong các dịp lễ hội truyền thống bằng tiếng Anh.']
        }
      },
      {
        name: 'Pronunciation: Sounds /s/ and /ʃ/',
        learningOutcomes: {
          nb: ['Nhận biết sự khác biệt giữa âm xát vô thanh /s/ (special, spring, celebrate) và /ʃ/ (sugar, wish, shopping, should).'],
          th: ['Phân loại đúng các từ trong bài thơ/lời chúc Tết chứa âm /s/ và /ʃ/.'],
          vd: ['Chọn từ có phần gạch chân phát âm khác trong đề thi trắc nghiệm.'],
          vdc: ['Đọc thuộc lòng câu chúc Tết tiếng Anh với ngữ điệu tự nhiên và chuẩn âm /s/, /ʃ/.']
        }
      }
    ]
  },
  {
    id: 'g6-unit-7',
    grade: 6,
    semester: 'semester_2',
    name: 'Unit 7: Television (Truyền hình)',
    category: 'Từ vựng & Ngữ pháp (Language Focus)',
    units: [
      {
        name: 'Vocabulary: TV programmes, people & descriptions',
        learningOutcomes: {
          nb: ['Nhận biết tên các chương trình TV: cartoon, game show, documentary, news programme, comedy, talent show, weather forecast.', 'Nhận biết từ chỉ người và tính chất: MC, newsreader, animated, educational, entertaining, clumsy, funny.'],
          th: ['Mô tả nội dung và ý nghĩa của các chương trình truyền hình yêu thích.'],
          vd: ['Viết đoạn văn ngắn về chương trình truyền hình yêu thích và lý do thích xem.'],
          vdc: ['Đánh giá tác động tích cực và tiêu cực của việc xem tivi đối với học sinh THCS.']
        }
      },
      {
        name: 'Grammar: Conjunctions (and, but, although, because, so) & Wh-questions',
        learningOutcomes: {
          nb: ['Nhận biết các liên từ nối câu: and (và), but (nhưng), although (mặc dù), because (bởi vì), so (vì vậy).', 'Nhận biết các từ để hỏi: What, Where, When, Who, Why, How, How often.'],
          th: ['Nối hai câu đơn thành một câu ghép hoặc câu phức sử dụng liên từ thích hợp.', 'Đặt câu hỏi có từ để hỏi cho phần gạch chân trong câu cho trước.'],
          vd: ['Viết lại câu đổi giữa \'because\' và \'so\', giữa \'although\' và \'but\'.'],
          vdc: ['Sáng tạo bài phỏng vấn một người dẫn chương trình hoặc diễn viên nổi tiếng.']
        }
      },
      {
        name: 'Pronunciation: Sounds /θ/ and /ð/',
        learningOutcomes: {
          nb: ['Nhận biết âm răng xát vô thanh /θ/ (theatre, through, birthday, thank) và hữu thanh /ð/ (there, weather, brother, although).'],
          th: ['Phân loại từ chứa chữ cái \'th\' phát âm là /θ/ hay /ð/.'],
          vd: ['Làm bài tập trắc nghiệm chọn từ phát âm khác biệt đối với âm /θ/ và /ð/.'],
          vdc: ['Luyện phát âm chuẩn xác cụm từ và câu có tần suất xuất hiện cao của âm \'th\'.']
        }
      }
    ]
  },
  {
    id: 'g6-unit-8',
    grade: 6,
    semester: 'semester_2',
    name: 'Unit 8: Sports and Games (Thể thao và Trò chơi)',
    category: 'Từ vựng & Ngữ pháp (Language Focus)',
    units: [
      {
        name: 'Vocabulary: Sports, equipment & sporting venues',
        learningOutcomes: {
          nb: ['Nhận biết tên môn thể thao: badminton, basketball, cycling, karate, table tennis, swimming, aerobics, chess.', 'Nhận biết dụng cụ thể thao: racket, ball, goggles, skateboard, sports shoes, boat.'],
          th: ['Sử dụng đúng động từ đi với thể thao: play + môn đồng đội/bóng, do + võ thuật/thể dục, go + môn đuôi -ing (go swimming, go cycling).'],
          vd: ['Viết đoạn văn ngắn kể về một môn thể thao em thường chơi vào cuối tuần.'],
          vdc: ['Viết bài giới thiệu tiểu sử của một vận động viên thể thao xuất sắc (Pelé, Messi, Ánh Viên...).']
        }
      },
      {
        name: 'Grammar: The Past Simple Tense & Imperatives',
        learningOutcomes: {
          nb: ['Nhận biết cấu trúc thì Quá khứ đơn với to be (was/were) và động từ thường có quy tắc (thêm -ed) và bất quy tắc (went, had, did, won, saw).', 'Nhận biết câu mệnh lệnh khẳng định (Pass the ball!) và phủ định (Don\'t run!).'],
          th: ['Chia đúng động từ ở thì Quá khứ đơn và nhận biết dấu hiệu thời gian: yesterday, last week, 2 days ago, in 2020.'],
          vd: ['Viết đoạn văn kể lại một trận thi đấu thể thao đáng nhớ trong quá khứ.'],
          vdc: ['Chuyển đổi câu linh hoạt giữa thì hiện tại đơn và quá khứ đơn, sửa lỗi sai thời thì trong văn bản.']
        }
      },
      {
        name: 'Pronunciation: Sounds /e/ and /æ/',
        learningOutcomes: {
          nb: ['Nhận biết âm nguyên âm ngắn /e/ (tennis, chess, exercise) và âm /æ/ (badminton, racket, match, champion).'],
          th: ['Phân biệt các cặp từ: pen/pan, men/man, bed/bad, lend/land.'],
          vd: ['Chọn từ có phần gạch chân phát âm khác trong đề thi trắc nghiệm.'],
          vdc: ['Đọc lưu loát bài tường thuật thể thao với ngữ điệu sôi động.']
        }
      }
    ]
  },
  {
    id: 'g6-unit-9',
    grade: 6,
    semester: 'semester_2',
    name: 'Unit 9: Cities of the World (Các thành phố trên thế giới)',
    category: 'Từ vựng & Ngữ pháp (Language Focus)',
    units: [
      {
        name: 'Vocabulary: Landmarks, cities & adjectives of description',
        learningOutcomes: {
          nb: ['Nhận biết tên các thành phố và kỳ quan thế giới: London, Tokyo, Sydney, New York, Big Ben, Eiffel Tower, Merlion, Opera House.', 'Nhận biết tính từ miêu tả: modern, ancient, crowded, rainy, sunny, polluted, famous, delicious.'],
          th: ['Đọc hiểu bưu thiếp (postcard) gửi từ một thành phố du lịch trên thế giới.'],
          vd: ['Viết bưu thiếp ngắn (40-50 từ) kể về chuyến du lịch thăm một thành phố nổi tiếng.'],
          vdc: ['Thuyết trình về nét văn hóa và ẩm thực đặc trưng của một thủ đô trên thế giới.']
        }
      },
      {
        name: 'Grammar: Possessive Adjectives & Possessive Pronouns',
        learningOutcomes: {
          nb: ['Nhận biết tính từ sở hữu: my, your, his, her, its, our, their.', 'Nhận biết đại từ sở hữu: mine, yours, his, hers, its, ours, theirs.'],
          th: ['Phân biệt cách dùng: Tính từ sở hữu + Noun (This is my book) và Đại từ sở hữu đứng độc lập thay thế cho Noun (This book is mine).'],
          vd: ['Viết lại câu thay thế cụm tính từ sở hữu bằng đại từ sở hữu tương ứng.'],
          vdc: ['Hoàn thiện đoạn hội thoại hỏi đáp quyền sở hữu đồ vật thất lạc.']
        }
      },
      {
        name: 'Pronunciation: Diphthongs /əʊ/ and /aʊ/',
        learningOutcomes: {
          nb: ['Nhận biết nguyên âm đôi /əʊ/ (cold, post, hotel, boat) và /aʊ/ (tower, crowded, town, house).'],
          th: ['Phân loại đúng các từ vựng du lịch chứa âm /əʊ/ và /aʊ/.'],
          vd: ['Làm bài tập trắc nghiệm phân biệt nguyên âm đôi trong đề kiểm tra.'],
          vdc: ['Phát âm chuẩn xác và tự nhiên các câu miêu tả thời tiết và địa danh.']
        }
      }
    ]
  },
  {
    id: 'g6-unit-10',
    grade: 6,
    semester: 'semester_2',
    name: 'Unit 10: Our Houses in the Future (Ngôi nhà trong tương lai)',
    category: 'Từ vựng & Ngữ pháp (Language Focus)',
    units: [
      {
        name: 'Vocabulary: Future house types, locations & smart appliances',
        learningOutcomes: {
          nb: ['Nhận biết các kiểu nhà tương lai: UFO house, houseboat, solar-powered house, underground house, skyscraper.', 'Nhận biết thiết bị thông minh: smart TV, automatic dishwasher, robot helper, solar panels, super car.'],
          th: ['Mô tả vị trí đặc biệt của ngôi nhà tương lai (on the Moon, under the ocean, in the mountains, in space).'],
          vd: ['Viết đoạn văn (50 từ) miêu tả ngôi nhà tương lai của em và các tiện ích công nghệ hiện đại.'],
          vdc: ['Sáng tạo ý tưởng ngôi nhà xanh tự cung cấp năng lượng và thân thiện môi trường.']
        }
      },
      {
        name: 'Grammar: Future Simple Tense (Will / Won\'t) & Modal Verb \'Might\'',
        learningOutcomes: {
          nb: ['Nhận biết cấu trúc thì Tương lai đơn: S + will / won\'t + V(nguyên thể) và \'might + V\' diễn tả khả năng có thể xảy ra trong tương lai.'],
          th: ['Phân biệt giữa \'will\' (chắc chắn sẽ xảy ra) và \'might\' (có thể xảy ra, không chắc chắn 50%).'],
          vd: ['Đặt câu dự đoán về công nghệ và cuộc sống của con người vào năm 2050.'],
          vdc: ['Viết lại câu dự đoán sử dụng \'will / won\'t\' hoặc \'might\' từ các gợi ý ngữ cảnh.']
        }
      },
      {
        name: 'Pronunciation: Consonant clusters /dr/ and /tr/',
        learningOutcomes: {
          nb: ['Nhận biết cụm phụ âm đầu /dr/ (draw, dream, drink, drive) và /tr/ (tree, travel, train, tractor).'],
          th: ['Phát âm chính xác các từ chứa cụm phụ âm /dr/ và /tr/.'],
          vd: ['Làm bài tập trắc nghiệm chọn từ phát âm khác biệt có chứa /dr/ và /tr/.'],
          vdc: ['Đọc lưu loát bài thơ ngắn về ước mơ tương lai với phát âm chuẩn phụ âm đôi.']
        }
      }
    ]
  },
  {
    id: 'g6-unit-11',
    grade: 6,
    semester: 'semester_2',
    name: 'Unit 11: Our Greener World (Thế giới xanh hơn của chúng ta)',
    category: 'Từ vựng & Ngữ pháp (Language Focus)',
    units: [
      {
        name: 'Vocabulary: The 3Rs (Reduce, Reuse, Recycle) & Environment',
        learningOutcomes: {
          nb: ['Nhận biết từ vựng quy tắc 3R: reduce, reuse, recycle, refillable, reusable, plastic bag, cloth bag, rubbish, noise pollution, deforestation.'],
          th: ['Phân loại các hành động bảo vệ môi trường theo đúng nhóm Reduce, Reuse, hoặc Recycle.'],
          vd: ['Viết đoạn văn (40-50 từ) đề xuất các việc học sinh nên làm để trường học và khu dân cư xanh hơn.'],
          vdc: ['Thiết kế dự án tái chế rác thải nhựa tại trường học kèm bài thuyết minh tiếng Anh.']
        }
      },
      {
        name: 'Grammar: First Conditional (Câu điều kiện loại 1)',
        learningOutcomes: {
          nb: ['Nhận biết cấu trúc câu điều kiện loại 1: If + S + V(hiện tại đơn), S + will / won\'t + V(nguyên thể).'],
          th: ['Hiểu bản chất diễn tả điều kiện có thật và kết quả có thể xảy ra ở hiện tại hoặc tương lai.'],
          vd: ['Nối hai mệnh đề nguyên nhân - kết quả thành câu điều kiện loại 1 (If we plant more trees, the air will be cleaner).'],
          vdc: ['Viết lại câu sử dụng \'If\' thay cho câu mệnh lệnh hoặc liên từ \'or\'.']
        }
      },
      {
        name: 'Pronunciation: Sounds /ɑː/ and /æ/ in environmental vocabulary',
        learningOutcomes: {
          nb: ['Nhận biết âm /ɑː/ (plant, glass, father) và âm /æ/ (can, plastic, bag, recycle).'],
          th: ['Phân biệt các cặp từ: part/pat, card/cat, heart/hat.'],
          vd: ['Làm bài tập trắc nghiệm chọn từ có phát âm nguyên âm khác biệt.'],
          vdc: ['Đọc tuyên ngôn vì môi trường với ngữ điệu kêu gọi mạnh mẽ và phát âm chuẩn.']
        }
      }
    ]
  },
  {
    id: 'g6-unit-12',
    grade: 6,
    semester: 'semester_2',
    name: 'Unit 12: Robots (Người máy)',
    category: 'Từ vựng & Ngữ pháp (Language Focus)',
    units: [
      {
        name: 'Vocabulary: Types of robots & daily / space abilities',
        learningOutcomes: {
          nb: ['Nhận biết các loại robot: home robot, teacher robot, worker robot, doctor robot, space robot.', 'Nhận biết các động từ chỉ năng lực: lift heavy things, make meals, guard the house, teach maths, do the laundry, repair machines.'],
          th: ['Hiểu và giải thích vai trò của robot trong đời sống sinh hoạt, y tế và công nghiệp.'],
          vd: ['Viết đoạn văn ngắn (50 từ) miêu tả một chú robot lý tưởng mà em muốn sở hữu.'],
          vdc: ['Bàn luận về lợi ích và những rủi ro khi robot thay thế con người làm một số công việc.']
        }
      },
      {
        name: 'Grammar: Superlative Adjectives & Modal Verb \'Could / Can\'',
        learningOutcomes: {
          nb: ['Nhận biết cấu trúc so sánh nhất của tính từ ngắn (the + adj-est) và tính từ dài (the most + adj).', 'Nhận biết modal verb \'can / can\'t\' (khả năng ở hiện tại) và \'could / couldn\'t\' (khả năng trong quá khứ).'],
          th: ['Vận dụng các tính từ so sánh nhất bất quy tắc: good -> the best, bad -> the worst, far -> the furthest/farthest.', 'Viết câu so sánh chú robot thông minh nhất hoặc nhanh nhất.'],
          vd: ['Viết lại câu so sánh hơn sang so sánh nhất hoặc ngược lại (No robot is smarter than Alpha -> Alpha is the smartest robot).'],
          vdc: ['Sửa lỗi sai trong các câu phức hợp về cấu trúc so sánh và khả năng hành động.']
        }
      },
      {
        name: 'Pronunciation: Diphthongs /ɔɪ/ and /aɪ/',
        learningOutcomes: {
          nb: ['Nhận biết nguyên âm đôi /ɔɪ/ (voice, toy, boy, coin, noise) và /aɪ/ (like, fly, type, high, light).'],
          th: ['Phân loại đúng các từ vựng công nghệ và đời sống chứa âm /ɔɪ/ và /aɪ/.'],
          vd: ['Làm bài tập trắc nghiệm ngữ âm phân biệt nguyên âm đôi.'],
          vdc: ['Đọc lưu loát các câu chuyện viễn tưởng ngắn về robot với phát âm tự nhiên.']
        }
      }
    ]
  }
];

export const COGNITIVE_LEVEL_LABELS: Record<
  'NB' | 'TH' | 'VD' | 'VDC',
  { code: string; label: string; fullName: string; color: string; bgBadge: string }
> = {
  NB: {
    code: 'NB',
    label: 'Nhận biết',
    fullName: 'Mức độ 1: Nhận biết (Remembering)',
    color: 'text-neutral-900',
    bgBadge: 'bg-neutral-100 text-black border-black',
  },
  TH: {
    code: 'TH',
    label: 'Thông hiểu',
    fullName: 'Mức độ 2: Thông hiểu (Understanding)',
    color: 'text-neutral-900',
    bgBadge: 'bg-neutral-200 text-black border-black',
  },
  VD: {
    code: 'VD',
    label: 'Vận dụng',
    fullName: 'Mức độ 3: Vận dụng (Applying)',
    color: 'text-neutral-900',
    bgBadge: 'bg-[#FFE500] text-black border-black',
  },
  VDC: {
    code: 'VDC',
    label: 'Vận dụng cao',
    fullName: 'Mức độ 4: Vận dụng cao (Analyzing & Creating)',
    color: 'text-black',
    bgBadge: 'bg-black text-white border-black',
  },
};

export const SEMESTER_LABELS: Record<string, string> = {
  mid_term_1: 'Giữa Học Kì 1 (Mid-term 1)',
  final_term_1: 'Cuối Học Kì 1 (Final-term 1)',
  mid_term_2: 'Giữa Học Kì 2 (Mid-term 2)',
  final_term_2: 'Cuối Học Kì 2 (Final-term 2)',
};

export const TEXTBOOK_LABELS: Record<string, string> = {
  GlobalSuccess: 'Global Success (Bộ Giáo Dục & Đào Tạo)',
  FriendsPlus: 'Friends Plus (Chân Trời Sáng Tạo)',
  iLearnSmartWorld: 'i-Learn Smart World',
  EnglishDiscovery: 'English Discovery',
};


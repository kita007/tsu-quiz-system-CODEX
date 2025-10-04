import { connectDatabase, disconnectDatabase } from '../config/database';
import { SubjectModel } from '../models/Subject';
import { UnitModel } from '../models/Unit';
import { QuestionModel } from '../models/Question';
import { logError, logInfo } from '../utils/logger';

const subjectCode = '32452';
const subjectName =
  'กลยุทธ์การจัดการทรัพยากรสมนุษย์และองค์การแห่งการเรียนรู้';

const unitDefinitions = [
  'บทนำสู่การจัดการทรัพยากรมนุษย์เชิงกลยุทธ์',
  'การวางแผนกำลังคนและการสรรหาบุคลากร',
  'การพัฒนาและฝึกอบรมบุคลากร',
  'การจัดการผลการปฏิบัติงานและการประเมินผล',
  'ระบบค่าตอบแทนและสวัสดิการ',
  'การจูงใจและการรักษาบุคลากร',
  'ความสัมพันธ์แรงงานและการจัดการความขัดแย้ง',
  'ความปลอดภัยและอาชีวอนามัยในที่ทำงาน',
  'จริยธรรมในการจัดการทรัพยากรมนุษย์',
  'เทคโนโลยีสารสนเทศในการจัดการทรัพยากรมนุษย์',
  'การจัดการความหลากหลายในองค์การ',
  'ภาวะผู้นำและการพัฒนาผู้นำ',
  'องค์การแห่งการเรียนรู้และการจัดการความรู้',
  'การเปลี่ยนแปลงองค์การและการพัฒนาองค์การ',
  'การเรียนรู้เชิงประสานการปฏิบัติงานจริง'
];

const explanationTemplate = (
  unitNumber: number,
  detail: string
): string => `หน่วยที่ ${unitNumber}: ${detail}`;

const options = ['A', 'B', 'C', 'D', 'E'] as const;

const createQuestion = (
  unitNumber: number,
  unitName: string,
  index: number
) => {
  const difficulty = index < 7 ? 'easy' : index < 14 ? 'medium' : 'hard';
  const correctAnswer = options[index % options.length];
  const reference = `หน่วยที่ ${unitNumber}, หน้า ${index + 1}-${index + 3}`;
  const baseConcept = index % 5;

  const scenario = [
    `องค์กรต้องการยกระดับผลการปฏิบัติงานด้าน ${unitName} อย่างยั่งยืน`,
    `ผู้จัดการฝ่ายทรัพยากรมนุษย์ต้องตัดสินใจเชิงกลยุทธ์เกี่ยวกับ ${unitName}`,
    `ทีมโครงการกำลังออกแบบแผนพัฒนาสำหรับ ${unitName}`,
    `นักศึกษาเตรียมสอบต้องเข้าใจปัจจัยสำคัญของ ${unitName}`,
    `ที่ปรึกษากำลังสรุปบทเรียนสำคัญสำหรับ ${unitName}`
  ][baseConcept];

  return {
    questionText: `${index + 1}. ในสถานการณ์ที่ ${scenario} ควรให้ความสำคัญกับประเด็นใดมากที่สุด?`,
    optionA: `เน้นการปฏิบัติตามขั้นตอนมาตรฐานของ ${unitName}`,
    optionB: `บูรณาการ ${unitName} เข้ากับเป้าหมายกลยุทธ์ขององค์การ`,
    optionC: `มุ่งเน้นผลลัพธ์ระยะสั้นในงาน ${unitName}`,
    optionD: `หลีกเลี่ยงการมีส่วนร่วมของผู้มีส่วนได้ส่วนเสียใน ${unitName}`,
    optionE: `พึ่งพาประสบการณ์ที่ผ่านมาโดยไม่ประเมิน ${unitName} ปัจจุบัน`,
    correctAnswer,
    explanation: explanationTemplate(
      unitNumber,
      'การเชื่อมโยงยุทธศาสตร์และการประเมินผลอย่างต่อเนื่องเป็นหัวใจสำคัญ'
    ),
    reference,
    difficulty
  };
};

const seed = async (): Promise<void> => {
  try {
    await connectDatabase();

    await Promise.all([
      QuestionModel.deleteMany({}),
      UnitModel.deleteMany({}),
      SubjectModel.deleteMany({ subjectCode })
    ]);

    const subject = await SubjectModel.create({
      subjectCode,
      subjectName,
      description: 'คอร์สติวเข้มสำหรับเตรียมสอบ มสธ. แบบครบวงจร',
      isActive: true,
      units: []
    });

    const units = await UnitModel.insertMany(
      unitDefinitions.map((unitName, index) => ({
        subjectId: subject._id,
        unitNumber: index + 1,
        unitName,
        description: unitName,
        isActive: true
      }))
    );

    await SubjectModel.updateOne(
      { _id: subject._id },
      { $set: { units: units.map((unit) => unit._id) } }
    );

    await Promise.all(
      units.map((unit) =>
        QuestionModel.insertMany(
          Array.from({ length: 20 }, (_, index) =>
            createQuestion(unit.unitNumber, unit.unitName, index)
          ).map((question) => ({
            ...question,
            unitId: unit._id
          }))
        )
      )
    );

    logInfo('✅ Database seeded successfully');
  } catch (error) {
    logError('Failed to seed database', error);
  } finally {
    await disconnectDatabase();
  }
};

void seed();

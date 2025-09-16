const Test = require("../models/test");

const getTests = async (req, res) => {
  try {
    const tests = await Test.list({ courseId: req.query.courseId, type: req.query.type });
    res.json({ success: true, tests });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

const startTest = async (req, res) => {
  try {
    const { id } = req.params;
    const questions = await Test.getQuestions(Number(id));
    const startTime = new Date().toISOString();
    const endTime = new Date(Date.now() + 60 * 60 * 1000).toISOString(); // 1h demo
    res.json({
      success: true,
      testSession: {
        sessionId: `TEST_${Date.now()}`,
        startTime,
        endTime,
        questions: questions.map(q => ({
          id: q.id,
          question: q.question,
          options: [q.option1, q.option2, q.option3, q.option4],
          marks: q.marks || 4,
          negativeMarks: q.negative_marks || 1
        }))
      }
    });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

const submitTest = async (req, res) => {
  try {
    const { sessionId } = req.params; // not used in demo
    const { answers, timeSpent, testId } = req.body;

    // naive scoring demo (assumes correct_option column is 1-4)
    const questions = await Test.getQuestions(Number(testId));
    let score = 0, correct = 0, incorrect = 0;
    const qMap = new Map(questions.map(q => [q.id, q]));

    for (const a of answers || []) {
      const q = qMap.get(a.questionId);
      if (!q) continue;
      if (Number(a.selectedOption) === Number(q.correct_option)) {
        score += q.marks || 4;
        correct++;
      } else {
        score -= q.negative_marks || 1;
        incorrect++;
      }
    }
    await Test.createAttempt(req.user.id, Number(testId), score, timeSpent || 0, JSON.stringify(answers || []));

    res.json({
      success: true,
      result: {
        score,
        maxScore: questions.reduce((s, q) => s + (q.marks || 4), 0),
        rank: 100, // demo
        percentile: 85.5, // demo
        correct,
        incorrect,
        unattempted: questions.length - (answers?.length || 0),
        analysis: { overall: { score, accuracy: `${Math.round((correct / questions.length) * 100)}%` } }
      }
    });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

module.exports = { getTests, startTest, submitTest };

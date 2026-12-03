import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button, Card, Chip, EmptyState, ProgressBar, Screen } from '@/components/ui';
import { getSubject, subjects, questionsOf } from '@/content';
import type { Question } from '@/content/types';
import { usePalette } from '@/hooks/use-palette';
import { useProgress } from '@/store/progress';

/** 静态导出：预渲染每个学科的练习页 */
export function generateStaticParams(): Record<string, string>[] {
  return subjects.map((subject) => ({ subjectId: subject.id }));
}

interface Option {
  key: string;
  text: string;
}

function optionsFor(q: Question): Option[] {
  if (q.type === 'judge') {
    return [
      { key: 'true', text: '正确' },
      { key: 'false', text: '错误' },
    ];
  }
  return (q.options ?? []).map((text, i) => ({
    key: String.fromCharCode(65 + i),
    text,
  }));
}

function correctKeysOf(q: Question): string[] {
  return Array.isArray(q.answer) ? q.answer : [q.answer];
}

const sameSet = (a: string[], b: string[]) =>
  [...a].sort().join('|') === [...b].sort().join('|');

export default function QuizScreen() {
  const { subjectId } = useLocalSearchParams<{ subjectId: string }>();
  const palette = usePalette();
  const { state, recordAnswer, finishAttempt, logMinutes } = useProgress();

  const subject = useMemo(() => getSubject(String(subjectId)), [subjectId]);

  const [onlyWrong, setOnlyWrong] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);

  const pool = useMemo(() => {
    if (!subject) return [] as Question[];
    if (!onlyWrong) return questionsOf(subject);
    const rec = state.quiz[subject.id];
    if (!rec || rec.wrongIds.length === 0) return questionsOf(subject);
    return questionsOf(subject).filter((q) => rec.wrongIds.includes(q.id));
  }, [subject, onlyWrong, state.quiz]);

  if (!subject) {
    return (
      <Screen>
        <EmptyState icon="🤔" title="找不到这个学科" />
      </Screen>
    );
  }

  // 首次进入时载入题池
  useEffect(() => {
    if (questions.length === 0 && pool.length > 0) {
      setQuestions(pool);
    }
  }, [pool, questions.length]);

  /** 切换"只练错题"模式并重置答题进度 */
  const toggleWrongMode = () => {
    const nextMode = !onlyWrong;
    const rec = state.quiz[subject.id];
    const source =
      nextMode && rec && rec.wrongIds.length > 0
        ? questionsOf(subject).filter((q) => rec.wrongIds.includes(q.id))
        : questionsOf(subject);
    setOnlyWrong(nextMode);
    setQuestions(source);
    setIndex(0);
    setSelected([]);
    setSubmitted(false);
    setCorrectCount(0);
    setWrongIds([]);
    setFinished(false);
  };

  const current = questions[index];
  const options = current ? optionsFor(current) : [];
  const answered = selected.length > 0;
  const isRight = current ? sameSet(selected, correctKeysOf(current)) : false;

  const toggleOption = (key: string) => {
    if (submitted) return;
    if (!current) return;
    if (current.type === 'multi') {
      setSelected((prev) =>
        prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
      );
    } else {
      setSelected([key]);
    }
  };

  const submit = () => {
    if (!current || !answered) return;
    setSubmitted(true);
    const right = sameSet(selected, correctKeysOf(current));
    // 每题立即入账，中途退出也不丢成绩
    recordAnswer(subject.id, { correct: right, questionId: current.id });
    if (right) setCorrectCount((c) => c + 1);
    else setWrongIds((prev) => [...prev, current.id]);
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      finish();
      return;
    }
    setIndex((i) => i + 1);
    setSelected([]);
    setSubmitted(false);
  };

  const finish = () => {
    setFinished(true);
    finishAttempt(subject.id);
    logMinutes(questions.length);
  };

  const restart = (wrongOnly: boolean) => {
    const source = wrongOnly
      ? questionsOf(subject).filter((q) => wrongIds.includes(q.id))
      : questionsOf(subject);
    setQuestions(source.length > 0 ? source : questionsOf(subject));
    setIndex(0);
    setSelected([]);
    setSubmitted(false);
    setCorrectCount(0);
    setWrongIds([]);
    setFinished(false);
  };

  /* ---------------- 结果页 ---------------- */
  if (finished) {
    const total = questions.length;
    const rate = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    return (
      <Screen>
        <View style={styles.resultHero}>
          <Text style={styles.resultScore}>{rate}</Text>
          <Text style={styles.resultUnit}>分</Text>
          <Text style={styles.resultLabel}>
            {correctCount} / {total} 题正确
          </Text>
        </View>

        <Card style={styles.resultCard}>
          <Text style={[styles.resultTitle, { color: palette.text }]}>本次表现</Text>
          <View style={styles.resultRow}>
            <Text style={[styles.resultKey, { color: palette.textSecondary }]}>正确</Text>
            <Text style={[styles.resultVal, { color: palette.success }]}>{correctCount}</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={[styles.resultKey, { color: palette.textSecondary }]}>错误</Text>
            <Text style={[styles.resultVal, { color: palette.danger }]}>
              {total - correctCount}
            </Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={[styles.resultKey, { color: palette.textSecondary }]}>正确率</Text>
            <Text style={[styles.resultVal, { color: palette.text }]}>{rate}%</Text>
          </View>
        </Card>

        {wrongIds.length > 0 ? (
          <Card style={styles.resultCard}>
            <Text style={[styles.resultTitle, { color: palette.text }]}>错题回顾</Text>
            {wrongIds.map((id) => {
              const q = questionsOf(subject).find((x) => x.id === id);
              if (!q) return null;
              return (
                <View key={id} style={styles.wrongItem}>
                  <Text style={[styles.wrongText, { color: palette.text }]} numberOfLines={2}>
                    {q.question}
                  </Text>
                  <Text style={[styles.wrongAnalysis, { color: palette.textSecondary }]}>
                    正确答案：{correctKeysOf(q).join('、')}
                  </Text>
                </View>
              );
            })}
          </Card>
        ) : (
          <Card style={styles.resultCard}>
            <Text style={[styles.perfectText, { color: palette.success }]}>
              🎉 全对！这一轮掌握得很扎实。
            </Text>
          </Card>
        )}

        <Button
          label="再练一遍"
          color={subject.color}
          style={styles.resultBtn}
          onPress={() => restart(false)}
        />
        {wrongIds.length > 0 ? (
          <Button
            label={`只练错题（${wrongIds.length}）`}
            variant="secondary"
            color={subject.color}
            style={styles.resultBtn}
            onPress={() => restart(true)}
          />
        ) : null}
        <Button
          label="返回学科页"
          variant="ghost"
          style={styles.resultBtn}
          onPress={() => router.push({ pathname: '/subject/[id]', params: { id: subject.id } })}
        />
      </Screen>
    );
  }

  /* ---------------- 答题页 ---------------- */
  return (
    <Screen>
      <View style={styles.nav}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Ionicons name="close" size={24} color={palette.text} />
        </Pressable>
        <Text style={[styles.navTitle, { color: palette.textSecondary }]}>
          {subject.name} · 练习
        </Text>
        <Pressable
          onPress={toggleWrongMode}
          hitSlop={8}
          style={styles.wrongToggle}>
          <Ionicons
            name={onlyWrong ? 'funnel' : 'funnel-outline'}
            size={16}
            color={onlyWrong ? subject.color : palette.textMuted}
          />
        </Pressable>
      </View>

      {questions.length === 0 ? (
        <EmptyState
          icon="📝"
          title="正在准备题目…"
          hint={onlyWrong ? '当前没有错题记录，先做一轮完整练习吧' : undefined}
        />
      ) : current ? (
        <View>
          <View style={styles.progressWrap}>
            <ProgressBar
              value={(index + 1) / questions.length}
              color={subject.color}
            />
            <Text style={[styles.progressText, { color: palette.textMuted }]}>
              {index + 1} / {questions.length}
            </Text>
          </View>

          <Card style={styles.questionCard}>
            <View style={styles.qMeta}>
              <Chip
                label={current.type === 'multi' ? '多选题' : current.type === 'judge' ? '判断题' : '单选题'}
                color={subject.color}
              />
              <Chip label={`难度 ${current.difficulty}`} />
              {current.source ? <Chip label={current.source} /> : null}
            </View>
            <Text style={[styles.questionText, { color: palette.text }]}>
              {current.question}
            </Text>
            {current.type === 'multi' ? (
              <Text style={[styles.multiHint, { color: palette.textMuted }]}>
                多选题 · 少选不得分
              </Text>
            ) : null}
          </Card>

          <View style={styles.options}>
            {options.map((opt) => {
              const chosen = selected.includes(opt.key);
              const isCorrectOption = correctKeysOf(current).includes(opt.key);
              const showRight = submitted && isCorrectOption;
              const showWrong = submitted && chosen && !isCorrectOption;

              const bg = showRight
                ? palette.successSoft
                : showWrong
                  ? palette.dangerSoft
                  : chosen
                    ? `${subject.color}14`
                    : palette.surface;
              const border = showRight
                ? palette.success
                : showWrong
                  ? palette.danger
                  : chosen
                    ? subject.color
                    : palette.border;

              return (
                <Pressable
                  key={opt.key}
                  onPress={() => toggleOption(opt.key)}
                  style={[styles.option, { backgroundColor: bg, borderColor: border }]}>
                  <View
                    style={[
                      styles.optionBadge,
                      {
                        borderColor: border,
                        backgroundColor: chosen ? border : 'transparent',
                      },
                    ]}>
                    {chosen ? (
                      <Text style={styles.optionBadgeText}>
                        {current.type === 'multi' ? '✓' : opt.key}
                      </Text>
                    ) : (
                      <Text style={[styles.optionBadgeIdle, { color: palette.textMuted }]}>
                        {opt.key}
                      </Text>
                    )}
                  </View>
                  <Text style={[styles.optionText, { color: palette.text }]}>
                    {opt.text}
                  </Text>
                  {showRight ? (
                    <Ionicons name="checkmark-circle" size={20} color={palette.success} />
                  ) : showWrong ? (
                    <Ionicons name="close-circle" size={20} color={palette.danger} />
                  ) : null}
                </Pressable>
              );
            })}
          </View>

          {submitted ? (
            <Card style={styles.analysisCard}>
              <View style={styles.analysisHead}>
                <Ionicons
                  name={isRight ? 'checkmark-circle' : 'close-circle'}
                  size={18}
                  color={isRight ? palette.success : palette.danger}
                />
                <Text
                  style={[
                    styles.analysisTitle,
                    { color: isRight ? palette.success : palette.danger },
                  ]}>
                  {isRight ? '回答正确' : '回答错误'}
                </Text>
                {!isRight ? (
                  <Text style={[styles.analysisAnswer, { color: palette.textSecondary }]}>
                    正确答案：{correctKeysOf(current).join('、')}
                  </Text>
                ) : null}
              </View>
              <Text style={[styles.analysisText, { color: palette.textSecondary }]}>
                {current.analysis}
              </Text>
            </Card>
          ) : null}

          {!submitted ? (
            <Button
              label="提交答案"
              color={subject.color}
              disabled={!answered}
              style={styles.actionBtn}
              onPress={submit}
            />
          ) : (
            <Button
              label={index + 1 >= questions.length ? '查看结果' : '下一题'}
              color={subject.color}
              style={styles.actionBtn}
              onPress={next}
            />
          )}
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
    marginTop: 4,
  },
  navTitle: { fontSize: 13, flex: 1, textAlign: 'center' },
  wrongToggle: { padding: 4 },
  progressWrap: { marginTop: 14, gap: 8 },
  progressText: { fontSize: 12, textAlign: 'right' },
  questionCard: { marginTop: 14 },
  qMeta: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  questionText: { fontSize: 17, lineHeight: 27, fontWeight: '600', marginTop: 12 },
  multiHint: { fontSize: 12, marginTop: 8 },
  options: { marginTop: 14, gap: 10 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  optionBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionBadgeText: { color: '#fff', fontSize: 13, fontWeight: '800' },
  optionBadgeIdle: { fontSize: 13, fontWeight: '700' },
  optionText: { flex: 1, fontSize: 14.5, lineHeight: 22 },
  analysisCard: { marginTop: 14 },
  analysisHead: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  analysisTitle: { fontSize: 14, fontWeight: '700' },
  analysisAnswer: { fontSize: 12.5 },
  analysisText: { fontSize: 13.5, lineHeight: 22, marginTop: 10 },
  actionBtn: { marginTop: 18 },
  resultHero: { alignItems: 'center', paddingVertical: 32 },
  resultScore: { fontSize: 64, fontWeight: '800', color: '#4F46E5' },
  resultUnit: { fontSize: 16, fontWeight: '700', color: '#4F46E5', marginTop: -8 },
  resultLabel: { fontSize: 14, color: '#64748B', marginTop: 10 },
  resultCard: { marginTop: 14 },
  resultTitle: { fontSize: 15, fontWeight: '700', marginBottom: 10 },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  resultKey: { fontSize: 13 },
  resultVal: { fontSize: 13, fontWeight: '700' },
  wrongItem: { paddingVertical: 8 },
  wrongText: { fontSize: 13.5, lineHeight: 20 },
  wrongAnalysis: { fontSize: 12, marginTop: 4 },
  perfectText: { fontSize: 14, fontWeight: '600', textAlign: 'center' },
  resultBtn: { marginTop: 12 },
});

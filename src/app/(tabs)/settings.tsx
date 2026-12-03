import Constants from 'expo-constants';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import {
  Button,
  Card,
  Chip,
  Row,
  Screen,
  SectionTitle,
  StatTile,
} from '@/components/ui';
import { ExportModal } from '@/components/export-modal';
import { subjects, totalUnits } from '@/content';
import { usePalette } from '@/hooks/use-palette';
import {
  readAiConfig,
  readApiKey,
  secureStorageHint,
  writeAiConfig,
  writeApiKey,
} from '@/lib/ai-config';
import { daysUntil, streakOf } from '@/lib/date';
import { useLibrary } from '@/store/library';
import { useNotes } from '@/store/notes';
import { useProgress } from '@/store/progress';
import { fontSize, radius, spacing } from '@/theme';

const GOAL_MIN = 30;
const GOAL_MAX = 300;
const GOAL_STEP = 15;
const GOAL_PRESETS = [45, 60, 90, 120];

/** 队列项类型的中文名 —— 导出时用 */
const QUEUE_KIND_LABEL: Record<string, string> = {
  read: '阅读',
  quiz: '练习',
  review: '复盘',
  practice: '实操',
  exam: '周测',
};

/** 校验 YYYY-MM-DD，且必须是真实存在的日期 */
function isValidDateKey(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  if (m < 1 || m > 12 || d < 1 || d > 31) return false;
  const date = new Date(y, m - 1, d);
  return (
    date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d
  );
}

export default function SettingsScreen() {
  const palette = usePalette();
  const { state, updateSettings, resetProgress } = useProgress();
  const { notes } = useNotes();
  const { queue, resources } = useLibrary();

  // 导出弹窗的内容
  const [exportPayload, setExportPayload] = useState<{
    title: string;
    content: string;
  } | null>(null);

  // AI 配置（可选，默认关闭）
  const [aiEnabled, setAiEnabled] = useState(false);
  const [aiBaseUrl, setAiBaseUrl] = useState('');
  const [aiModel, setAiModel] = useState('gpt-4o-mini');
  const [apiKey, setApiKey] = useState('');
  const [aiSaved, setAiSaved] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [config, key] = await Promise.all([readAiConfig(), readApiKey()]);
      if (cancelled) return;
      setAiEnabled(config.enabled);
      setAiBaseUrl(config.baseUrl);
      setAiModel(config.model);
      setApiKey(key);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const settings = state.settings;
  const [examSubjectId, setExamSubjectId] = useState<string | null>(
    settings.examSubjectId
  );
  const [examDateText, setExamDateText] = useState(settings.examDate ?? '');
  const [dateError, setDateError] = useState<string | null>(null);

  useEffect(() => {
    setExamSubjectId(settings.examSubjectId);
    setExamDateText(settings.examDate ?? '');
  }, [settings.examSubjectId, settings.examDate]);

  const goal = settings.dailyGoalMinutes;
  const totalMinutes = Object.values(state.minutes).reduce((sum, n) => sum + n, 0);
  const mastered = Object.keys(state.units).filter((id) => state.units[id]).length;
  const checkinDays = state.checkins.length;
  const streak = streakOf(state.checkins);
  const examSubject = subjects.find((s) => s.id === settings.examSubjectId);
  const countdown =
    settings.examDate !== null ? daysUntil(settings.examDate) : null;
  const version = Constants.expoConfig?.version ?? '1.0.0';

  const setGoal = (value: number) => {
    const next = Math.max(GOAL_MIN, Math.min(GOAL_MAX, value));
    updateSettings({ dailyGoalMinutes: next });
  };

  const handleSaveExam = () => {
    const value = examDateText.trim();
    if (value === '') {
      setDateError(null);
      updateSettings({ examDate: null, examSubjectId: null });
      return;
    }
    if (!isValidDateKey(value)) {
      setDateError('日期格式应为 YYYY-MM-DD，且必须是真实存在的日期');
      return;
    }
    setDateError(null);
    updateSettings({ examDate: value, examSubjectId });
  };

  /** 保存 AI 配置：地址与模型进 AsyncStorage，Key 进 SecureStore */
  const handleSaveAi = async () => {
    await writeAiConfig({
      baseUrl: aiBaseUrl.trim(),
      model: aiModel.trim() || 'gpt-4o-mini',
      enabled: aiEnabled,
    });
    await writeApiKey(apiKey);
    setAiSaved(true);
    setTimeout(() => setAiSaved(false), 2000);
  };

  const aiReady = aiBaseUrl.trim().length > 0 && apiKey.trim().length > 0;

  const handleExportNotes = () => {
    const lines: string[] = [
      '# 我的笔记',
      '',
      '导出时间：' + new Date().toLocaleString('zh-CN'),
      '',
    ];
    if (notes.length === 0) {
      lines.push('（还没有笔记）');
    }
    for (const note of notes) {
      const subject = note.subjectId
        ? subjects.find((s) => s.id === note.subjectId)
        : undefined;
      lines.push('## ' + note.title);
      lines.push('- 所属：' + (subject ? subject.name : '未分类'));
      if (note.tags.length > 0) lines.push('- 标签：' + note.tags.join('、'));
      lines.push('');
      lines.push(note.body || '（空）');
      lines.push('');
    }
    setExportPayload({ title: '导出笔记', content: lines.join('\n') });
  };

  const handleExportQueue = () => {
    const lines: string[] = ['# 我的学习队列', ''];
    if (queue.length === 0) {
      lines.push('（队列是空的）');
    }
    queue.forEach((item, index) => {
      const subject = item.subjectId
        ? subjects.find((s) => s.id === item.subjectId)
        : undefined;
      lines.push((index + 1) + '. ' + item.title);
      lines.push('   - 类型：' + (QUEUE_KIND_LABEL[item.kind] ?? item.kind));
      lines.push('   - 预计：' + item.minutes + ' 分钟');
      if (subject) lines.push('   - 学科：' + subject.name);
      if (item.scheduledDate) lines.push('   - 排期：' + item.scheduledDate);
      lines.push('   - 状态：' + (item.done ? '已完成' : '待办'));
    });
    setExportPayload({ title: '导出学习队列', content: lines.join('\n') });
  };

  const handleExportResources = () => {
    const lines: string[] = ['# 我的资源库', ''];
    if (resources.length === 0) {
      lines.push('（资源库是空的）');
    }
    for (const item of resources) {
      lines.push('## ' + item.title);
      if (item.url) lines.push('- 链接：' + item.url);
      lines.push('- 来源：' + item.source);
      if (item.tags.length > 0) lines.push('- 标签：' + item.tags.join('、'));
      if (item.note) lines.push('- 备注：' + item.note);
      lines.push('');
    }
    setExportPayload({ title: '导出资源库', content: lines.join('\n') });
  };

  const handleExport = () => {
    const summary = {
      起始日期: state.startDate,
      打卡天数: checkinDays,
      连续打卡: streak,
      累计学习分钟: totalMinutes,
      已掌握知识点: mastered,
      已完成计划任务: Object.keys(state.tasks).filter((k) => state.tasks[k]).length,
      各学科答题: subjects.map((s) => {
        const record = state.quiz[s.id];
        return {
          学科: s.name,
          已练: record?.total ?? 0,
          正确: record?.correct ?? 0,
          错题: record?.wrongIds.length ?? 0,
        };
      }),
      每日目标分钟: settings.dailyGoalMinutes,
      考试日期: settings.examDate,
      考试学科: examSubject?.name ?? '未设置',
    };
    Alert.alert('学习数据导出', JSON.stringify(summary, null, 2), [{ text: '好' }]);
  };

  const handleReset = () => {
    Alert.alert(
      '清空所有数据',
      '将删除全部学习记录：打卡、学习时长、知识点掌握、答题与错题、计划任务。操作不可恢复，确定继续吗？',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '确认清空',
          style: 'destructive',
          onPress: () => resetProgress(),
        },
      ]
    );
  };

  return (
    <Screen bottomInset={16}>
      {/* 学习目标 */}
      <SectionTitle title="学习目标" subtitle="每天想投入多少时间" />
      <Card>
        <View style={styles.stepper}>
          <Pressable
            onPress={() => setGoal(goal - GOAL_STEP)}
            disabled={goal <= GOAL_MIN}
            style={[
              styles.stepButton,
              {
                borderColor: palette.border,
                backgroundColor: palette.surfaceAlt,
                opacity: goal <= GOAL_MIN ? 0.4 : 1,
              },
            ]}>
            <Text style={[styles.stepSign, { color: palette.text }]}>−</Text>
          </Pressable>

          <View style={styles.stepValueWrap}>
            <Text style={[styles.stepValue, { color: palette.primary }]}>{goal}</Text>
            <Text style={[styles.stepLabel, { color: palette.textSecondary }]}>分钟 / 天</Text>
          </View>

          <Pressable
            onPress={() => setGoal(goal + GOAL_STEP)}
            disabled={goal >= GOAL_MAX}
            style={[
              styles.stepButton,
              {
                borderColor: palette.border,
                backgroundColor: palette.surfaceAlt,
                opacity: goal >= GOAL_MAX ? 0.4 : 1,
              },
            ]}>
            <Text style={[styles.stepSign, { color: palette.text }]}>+</Text>
          </Pressable>
        </View>

        <Text style={[styles.hint, { color: palette.textMuted }]}>
          每次调整 {GOAL_STEP} 分钟，可在 {GOAL_MIN}~{GOAL_MAX} 分钟之间设置
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipScroll}
          keyboardShouldPersistTaps="handled">
          {GOAL_PRESETS.map((preset) => (
            <Pressable key={preset} onPress={() => setGoal(preset)}>
              <Chip
                label={`${preset} 分钟`}
                color={goal === preset ? palette.primary : undefined}
                tone={goal === preset ? 'primary' : 'neutral'}
              />
            </Pressable>
          ))}
        </ScrollView>
      </Card>

      {/* 考试倒计时 */}
      <SectionTitle title="考试倒计时" subtitle="选好科目与日期，随时看剩余时间" />
      <Card>
        <Text style={[styles.fieldLabel, { color: palette.textSecondary }]}>考试科目</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipScroll}
          keyboardShouldPersistTaps="handled">
          <Pressable onPress={() => setExamSubjectId(null)}>
            <Chip
              label="不设置"
              color={examSubjectId === null ? palette.primary : undefined}
              tone={examSubjectId === null ? 'primary' : 'neutral'}
            />
          </Pressable>
          {subjects.map((subject) => (
            <Pressable key={subject.id} onPress={() => setExamSubjectId(subject.id)}>
              <Chip
                label={`${subject.emoji} ${subject.shortName}`}
                color={examSubjectId === subject.id ? subject.color : undefined}
                tone={examSubjectId === subject.id ? 'primary' : 'neutral'}
              />
            </Pressable>
          ))}
        </ScrollView>

        <Text style={[styles.fieldLabel, { color: palette.textSecondary }]}>考试日期</Text>
        <TextInput
          value={examDateText}
          onChangeText={(value: string) => {
            setExamDateText(value);
            if (dateError) setDateError(null);
          }}
          placeholder="YYYY-MM-DD"
          placeholderTextColor={palette.textMuted}
          keyboardType="numbers-and-punctuation"
          autoCapitalize="none"
          autoCorrect={false}
          maxLength={10}
          style={[
            styles.input,
            {
              color: palette.text,
              backgroundColor: palette.surfaceAlt,
              borderColor: dateError ? palette.danger : palette.border,
            },
          ]}
        />
        {dateError ? (
          <Text style={[styles.errorText, { color: palette.danger }]}>{dateError}</Text>
        ) : null}

        <Button label="保存倒计时" onPress={handleSaveExam} style={styles.saveButton} />

        <View style={[styles.countdownBox, { backgroundColor: palette.surfaceAlt }]}>
          {countdown === null ? (
            <Text style={[styles.countdownText, { color: palette.textSecondary }]}>
              还没有设置考试日期
            </Text>
          ) : (
            <>
              <Text style={[styles.countdownNumber, { color: palette.primary }]}>
                {Math.abs(countdown)}
                <Text style={[styles.countdownUnit, { color: palette.textSecondary }]}> 天</Text>
              </Text>
              <Text style={[styles.countdownText, { color: palette.textSecondary }]}>
                {countdown >= 0 ? '距离' : '已过去'}
                {examSubject ? `${examSubject.name} ` : '目标考试 '}
                {countdown >= 0 ? '还有' : ''}
                {Math.abs(countdown)} 天
              </Text>
            </>
          )}
        </View>
      </Card>

      {/* 计划起始日 */}
      <SectionTitle title="计划起始日" subtitle="28 天计划的第 1 天" />
      <Card>
        <Row>
          <View style={styles.flex}>
            <Text style={[styles.startDate, { color: palette.text }]}>{state.startDate}</Text>
            <Text style={[styles.hint, { color: palette.textSecondary }]}>
              计划从首次打开 App 起算，按 4 周（28 天）推进，结束前可在计划页回看每天的安排。
            </Text>
          </View>
          <Chip label="只读" tone="neutral" />
        </Row>
      </Card>

      {/* 笔记与队列导出 */}
      <SectionTitle title="笔记与队列" subtitle="导出成 Markdown，粘到任何地方" />
      <Card>
        <View style={styles.statRow}>
          <StatTile value={notes.length} label="笔记" tone="primary" />
          <StatTile value={queue.length} label="队列条目" tone="success" />
          <StatTile value={resources.length} label="资源" tone="warn" />
        </View>
        <Text style={[styles.hint, { color: palette.textMuted }]}>
          导出只是把文字摊给你看，可以一键复制。App 本身不会把任何内容传到网上。
        </Text>
        <Button
          label="导出笔记（Markdown）"
          variant="secondary"
          onPress={handleExportNotes}
          style={styles.dataButton}
        />
        <Button
          label="导出队列（Markdown）"
          variant="secondary"
          onPress={handleExportQueue}
          style={styles.dataButton}
        />
        <Button
          label="导出资源（Markdown）"
          variant="secondary"
          onPress={handleExportResources}
          style={styles.dataButton}
        />
      </Card>

      {/* AI 辅助（可选） */}
      <SectionTitle title="AI 辅助（可选）" subtitle="默认完全离线，填了才联网" />
      <Card>
        <Text style={[styles.hint, { color: palette.textSecondary }]}>
          什么都不填就什么都不发生 —— App 不会产生任何网络请求。想用大模型做笔记整理、单元自测或错题复盘时，
          填一个兼容 OpenAI 格式的接口地址和 Key 就行。
        </Text>

        <Text style={[styles.fieldLabelTop, { color: palette.textSecondary }]}>接口地址 Base URL</Text>
        <TextInput
          value={aiBaseUrl}
          onChangeText={setAiBaseUrl}
          placeholder="https://api.example.com/v1"
          placeholderTextColor={palette.textMuted}
          autoCapitalize="none"
          autoCorrect={false}
          style={[
            styles.input,
            {
              color: palette.text,
              backgroundColor: palette.surfaceAlt,
              borderColor: palette.border,
            },
          ]}
        />

        <Text style={[styles.fieldLabelTop, { color: palette.textSecondary }]}>API Key</Text>
        <TextInput
          value={apiKey}
          onChangeText={setApiKey}
          placeholder="sk-..."
          placeholderTextColor={palette.textMuted}
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry
          style={[
            styles.input,
            {
              color: palette.text,
              backgroundColor: palette.surfaceAlt,
              borderColor: palette.border,
            },
          ]}
        />
        <Text style={[styles.hint, { color: palette.textMuted }]}>{secureStorageHint()}</Text>

        <Text style={[styles.fieldLabelTop, { color: palette.textSecondary }]}>模型</Text>
        <TextInput
          value={aiModel}
          onChangeText={setAiModel}
          placeholder="gpt-4o-mini"
          placeholderTextColor={palette.textMuted}
          autoCapitalize="none"
          autoCorrect={false}
          style={[
            styles.input,
            {
              color: palette.text,
              backgroundColor: palette.surfaceAlt,
              borderColor: palette.border,
            },
          ]}
        />

        <Pressable onPress={() => setAiEnabled(!aiEnabled)} style={styles.switchRow}>
          <View
            style={[
              styles.checkbox,
              {
                borderColor: aiEnabled ? palette.primary : palette.border,
                backgroundColor: aiEnabled ? palette.primary : palette.surface,
              },
            ]}>
            {aiEnabled ? (
              <Text style={[styles.checkMark, { color: palette.surface }]}>✓</Text>
            ) : null}
          </View>
          <View style={styles.flex}>
            <Text style={[styles.switchTitle, { color: palette.text }]}>启用 AI 辅助</Text>
            <Text style={[styles.hint, { color: palette.textMuted }]}>
              {aiReady ? '接口地址与 Key 都在，随时可用' : '还差接口地址或 Key'}
            </Text>
          </View>
        </Pressable>

        <Button
          label={aiSaved ? '已保存 ✓' : '保存 AI 配置'}
          onPress={handleSaveAi}
          style={styles.saveButton}
        />
      </Card>

      {/* 学习数据 */}
      <SectionTitle title="学习数据" subtitle="全部记录都保存在本机" />
      <Card>
        <View style={styles.statRow}>
          <StatTile value={checkinDays} label="打卡天数" tone="primary" hint={`连续 ${streak} 天`} />
          <StatTile value={totalMinutes} label="累计分钟" tone="success" />
          <StatTile value={mastered} label="已掌握单元" tone="warn" />
        </View>
        <Text style={[styles.hint, { color: palette.textMuted }]}>
          全站共 {totalUnits} 个单元，掌握进度 {Math.round((mastered / Math.max(1, totalUnits)) * 100)}%
        </Text>

        <Button
          label="导出学习数据"
          variant="secondary"
          onPress={handleExport}
          style={styles.dataButton}
        />
        <Button
          label="清空所有数据"
          variant="secondary"
          color={palette.danger}
          onPress={handleReset}
          style={styles.dataButton}
        />
      </Card>

      <ExportModal
        visible={exportPayload !== null}
        title={exportPayload ? exportPayload.title : ''}
        content={exportPayload ? exportPayload.content : ''}
        onClose={() => setExportPayload(null)}
      />

      {/* 关于 */}
      <SectionTitle title="关于" />
      <Card>
        <Row>
          <View style={styles.flex}>
            <Text style={[styles.appName, { color: palette.text }]}>学习中枢 Study Hub</Text>
            <Text style={[styles.hint, { color: palette.textMuted }]}>版本 {version}</Text>
          </View>
          <Chip label="离线可用" tone="success" />
        </Row>
        <View style={[styles.divider, { backgroundColor: palette.border }]} />
        <Text style={[styles.aboutTitle, { color: palette.text }]}>数据存储</Text>
        <Text style={[styles.hint, { color: palette.textSecondary }]}>
          全部数据保存在本机，不上传服务器，无需登录，也不收集任何个人信息。
          默认完全离线；只有你在上面主动填了 AI 接口与 Key，相关功能才会联网，且请求只发往你填的地址。
        </Text>
        <Text style={[styles.aboutTitle, { color: palette.text }]}>内容说明</Text>
        <Text style={[styles.hint, { color: palette.textSecondary }]}>
          内置 {subjects.length} 门学科、{subjects.reduce((sum, s) => sum + s.modules.length, 0)} 个模块，
          按通识 / 工具与工程 / 思想与生活 / 考证四类分组组织。题库是可选练习包，
          只有需要刷题的学科才有。
        </Text>
      </Card>
    </Screen>
  );
}

/* ------------------------------------------------------------------ */
/* 样式                                                                */
/* ------------------------------------------------------------------ */

const styles = StyleSheet.create({
  flex: { flex: 1 },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  stepButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepSign: { fontSize: fontSize.heading, fontWeight: '700', lineHeight: 26 },
  stepValueWrap: { alignItems: 'center', paddingHorizontal: spacing.lg },
  stepValue: { fontSize: fontSize.hero, fontWeight: '800' },
  stepLabel: { fontSize: fontSize.caption, marginTop: 2 },
  hint: { fontSize: fontSize.small, marginTop: spacing.sm, lineHeight: 20 },
  chipScroll: { gap: spacing.sm, paddingVertical: spacing.md, paddingRight: spacing.lg },
  fieldLabel: { fontSize: fontSize.caption, fontWeight: '600' },
  fieldLabelTop: { fontSize: fontSize.caption, fontWeight: '600', marginTop: spacing.lg },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  switchTitle: { fontSize: fontSize.body, fontWeight: '700' },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: { fontSize: 14, fontWeight: '900' },
  input: {
    marginTop: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: fontSize.body,
  },
  errorText: { fontSize: fontSize.caption, marginTop: spacing.sm },
  saveButton: { marginTop: spacing.md },
  countdownBox: {
    marginTop: spacing.lg,
    borderRadius: radius.md,
    padding: spacing.lg,
    alignItems: 'center',
  },
  countdownNumber: { fontSize: fontSize.hero, fontWeight: '800' },
  countdownUnit: { fontSize: fontSize.body, fontWeight: '600' },
  countdownText: { fontSize: fontSize.small, marginTop: 2 },
  startDate: { fontSize: fontSize.heading, fontWeight: '800' },
  statRow: { flexDirection: 'row', gap: spacing.md },
  dataButton: { marginTop: spacing.md },
  appName: { fontSize: fontSize.body, fontWeight: '700' },
  divider: { height: StyleSheet.hairlineWidth, marginVertical: spacing.md },
  aboutTitle: { fontSize: fontSize.small, fontWeight: '700', marginBottom: spacing.xs },
});

# 受け取った行の頭に、始めてからの秒数を付ける（手元で、出る順番と間隔を確かめるため）
use Time::HiRes qw(time);
$| = 1;
my $t0 = time;
while (<STDIN>) { printf "%3.1fs  %s", time - $t0, $_; }
